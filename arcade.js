function t2(n){return n==="gal"?"standup":n==="yariv"?"overage":"score-"+n}var n2={home:"menu",choose:"menu",review:"menu",crawl:"crawl",modes:"cantina",pairs:"cantina",custom:"cantina",perks:"cantina"};function ag(n){return n2[n]||(n.startsWith("victory")?"menu":n.startsWith("loss")?"cantina":"")}var bf=class{constructor(e,t,i){this.ctx=e,this.bus=t,this.load=i}play(e,t,i,s,{since:r=null,backup:o=!0}={}){let a=t2(e);if(this.current&&this.request?.owner===s&&this.request.phase===t){this.request.volume=i,this.current?.gain.gain.setTargetAtTime(i,this.ctx.currentTime,.03);return}this.stop();let c=this.request={name:a,phase:t,volume:i,owner:s},f=(u,d)=>{if(!u||c!==this.request||this.current&&d!==a)return;this.fade();let m=this.ctx,l=m.createBufferSource(),x=m.createGain(),p=t?1.065:1,g=r===null?0:m.currentTime-r;if(g>u.duration-1)return;l.buffer=u,l.loop=r===null,l.playbackRate.value=p,l.connect(x).connect(this.bus);let v=m.currentTime;x.gain.value=0,x.gain.linearRampToValueAtTime(c.volume,v+.06);let S=this.saved,_=r!==null?g:S?.owner===s&&S.phase===t&&S.name===d?S.offset:t?u.duration/2:0;l.start(v,_),this.current={owner:s,phase:t,source:l,gain:x,name:d,time:v,offset:_,rate:p}},h=()=>{if(o&&this.request===c&&!this.current){let u=a==="standup"?"overage":"standup";this.load(u).then(d=>f(d,u))}};this.timer=setTimeout(h,750),this.load(a).then(u=>{c===this.request&&(clearTimeout(this.timer),u?f(u,a):h())})}fade(){let e=this.current;if(!e)return;let t=this.ctx.currentTime,i=e.gain.gain;this.saved={owner:e.owner,phase:e.phase,name:e.name,offset:(e.offset+(t-e.time)*e.rate)%e.source.buffer.duration},i.cancelScheduledValues(t),i.setTargetAtTime(0,t,.012),e.source.stop(t+.065),this.current=null}duck(e){let t=this.current?.gain.gain,i=this.ctx.currentTime;t&&(t.cancelScheduledValues(i),t.setTargetAtTime(this.request.volume*.4,i,.05),t.setTargetAtTime(this.request.volume,i+e,.3))}stop(){clearTimeout(this.timer),this.request=null,this.fade()}};var Sf=class{constructor(){this.reset()}reset(){this.first=!0,this.dx=this.dy=0}move(e,t){let i=this.first?112:224;this.first=!1,!(!Number.isFinite(e)||!Number.isFinite(t)||Math.hypot(e,t)>i)&&(this.dx+=e,this.dy+=t)}flush(e,t){let i=this.dx*.00238*t,s=this.dy*.00165*t,r=Math.max(1,Math.hypot(i,s)/.45);e.mx+=i/r,e.my+=s/r,this.dx=this.dy=0}};function lg(n){let e=[],t=[],i=[];function s(u,d,m,l,x,p="deck",g=""){let v=g.endsWith("x"),S=g.startsWith("-")?1:-1;e.push({x:u,z:d,rx:m/2,rz:l/2,height:x,style:p,solid:!0,ax:g&&v?x*S/m:0,az:g&&!v?x*S/l:0})}let r=(u,d,m,l,x,p)=>s(u,d,m,l,x,"ramp",p),o=(u,d,m=1.16,l=5.85)=>s(u,d,m,m,l,"post"),a=(u,d)=>t.push({x:u,z:d}),c=(u,d)=>i.push({x:u,z:d,wait:0}),f,h;switch(n){case"gal":f=12.2,h=11.6,s(0,-8.8,12,3.8,1.5),r(0,-5.65,4.2,2.5,1.5,"z"),s(0,-9.38,5,2.6,2.62),c(0,-9.3);for(let u of[-1,1])s(7.95*u,-3.9,3.9,13.6,1.5),r(7.95*u,4.65,3.9,3.5,1.5,"z"),o(5.25*u,-3.93),o(5.43*u,5.96,1.37),a(4.62*u,-.9),c(7.96*u,.65);s(0,9,8,2.8,1.15);break;case"elad":f=11.6,h=13.1;for(let u of[-1,1])s(u*7.9,u*.75,3.8,13,1.34),r(u*7.9,u*9.05,3.8,3.6,1.34,u>0?"z":"-z"),s(u*3.8,u*9.5,4.4,3.8,1.4),s(u*6.45,-u*6.83,5,2.16,2.58),c(u*6.45,-u*6.78),a(u*4.87,-u*3.4),o(-u*3.92,u*5.92,1.32);s(0,-10.4,5.4,3.3,1.52),r(0,-7.3,3.1,2.9,1.52,"z");break;case"michael":f=11.1,h=10.15;for(let u of[-1,1]){s(0,u*7.47,8,2.94,1.3),c(0,u*7.28),r(0,u*5,3.8,2,1.3,u<0?"z":"-z");for(let d of[-1,1])o(4.88*u,4.84*d,.94,4.22),s(u*7.7,4.63*d,3.28,4.6,1.15);a(u*4.85,0),s(u*7.7,0,3.28,4.66,2.45)}break;case"sean":f=13.55,h=11.45;for(let u of[-1,1]){for(let d of[-1,1])o(6.66*u,4.55*d,1.51,5.85),o(10.98*u,1.55*d,1.37,4.65);s(6.66*u,0,1.51,7.6,1.22),s(9.13*u,0,3.42,11.2,2.55),c(9.13*u,0),r(9.13*u,7.7*u,3.42,4.2,2.55,u>0?"z":"-z"),a(5.32*u,2.62*u),s(1.9*u,-8.13*u,6.65,2.8,1.48)}break;case"daniel":f=13.9,h=11.85,s(0,-8.23,17,4.62,1.35),r(0,-4.61,3.2,2.62,1.35,"z"),s(0,-9,6.35,2.94,2.48),c(0,-8.81);for(let u of[-1,1])o(u*6.14,-2.63,1.39,5.84),o(u*6.14,4.64,1.39,5.84),s(u*9.28,.06,4.9,3.25,1.33),r(u*9.28,3.4,4.9,3.43,1.33,"z"),c(u*9.28,0),a(u*4.13,-4.26);s(0,8.56,7.84,3.37,1.5);break;case"yehuda":f=10.9,h=14.85;for(let u of[-1,1])s(u*6.83,-3.2*u,2.8,11.2,1.4),r(u*6.83,3.91*u,2.8,3.02,1.4,u>0?"z":"-z"),o(4.21*u,-4.12*u,1.22),o(4.21*u,-8.15*u,1.22),s(2.82*u,10.89*u,9.3,4,1.39),r(1.2*u,7.41*u,3.1,2.96,1.39,u>0?"-z":"z"),s(6.73*u,-7.33*u,3.14,2.94,2.6),c(6.73*u,-7.33*u),a(4.13*u,-6.08*u);break;case"tal":f=11.28,h=14.5;for(let u of[-1,1]){s(0,u*10.39,12.52,5.42,1.55),s(0,u*11.68,6.16,2.82,2.65),c(0,u*11.68),a(0,u*6.42);for(let d of[-1,1])r(d*4.65,u*5.99,3.04,3.38,1.55,u>0?"-z":"z"),o(d*5.65,u*2.52,.94,6.37);s(8.03*u,0,3.44,12.54,1.22)}break;case"yaron":f=14.15,h=10.62;for(let u of[-1,1]){s(u*9.33,0,6.72,12.36,1.18),s(u*11.21,0,2.96,12.36,2.32),c(u*11,0),a(u*4.58,0),r(u*7.85,7.4*u,3.76,2.44,1.18,u>0?"z":"-z");for(let d of[-1,1])o(u*4.85,d*4.68,.9,4.8);s(0,u*7.88,6.9,2.36,1.4)}break;case"amir":f=14.2,h=14.2,s(0,-9.6,7.6,5,1.45),r(0,-5.75,4,2.7,1.45,"z"),s(0,-10.6,4,2.7,2.7),c(0,-10.5);for(let u of[-1,1])s(u*10.1,0,4.4,9.4,1.4),r(u*10.1,6.35,4.4,3.3,1.4,"z"),s(u*11.3,-1.6,2.1,3.2,2.6),c(u*11.3,-1.6),o(u*5.6,-6.7,1.3,5.85),o(u*5.6,6.7,1.3,5.85),a(u*5.7,0),a(u*8.4,-9),s(u*5.4,11,5,3.6,1.3);break;case"yariv":f=13.85,h=13.65;for(let u of[-1,1])for(let d of[-1,1])s(8.12*u,8.12*d,7,6.78,1.34),s(9.68*u,9.64*d,3.88,3.74,2.4),o(6.38*u,6.64*d,.95,5.3),c(9.23*u,9.27*d),u===d?(r(8.25*u,3.02*d,3.15,3.42,1.34,d>0?"-z":"z"),a(3.23*u,6*d)):(r(2.94*u,8.39*d,3.36,3.2,1.34,u>0?"-x":"x"),a(6*u,3.16*d));break}return{w:f,h,x:f-.94,z:h-.94,terrain:e,pads:t,prizes:i}}function xo(n,e,t,i=0){return!n.ax&&!n.az?n.height:Math.max(0,Math.min(n.height,n.height*.5+n.ax*(e-n.x)+n.az*(t-n.z)+i*(Math.abs(n.ax)+Math.abs(n.az))))}function Ke(n,e,t,i=0,s=1/0){let r=0;for(let o of n.solids){if(!o.solid&&!o.hp||Math.abs(o.x-e)>o.rx+i||Math.abs(o.z-t)>o.rz+i)continue;let a=xo(o,e,t,i);a<=s&&(r=Math.max(r,a))}return r}var{sin:i2,cos:s2,PI:r2,abs:o2,hypot:a2,random:Cs}=Math;function tr(n,e,t,{y:i=1,tall:s=0,up:r=2,out:o=1.7,way:a=0,wide:c=2*r2,ttl:f=3.2}={}){for(let h=0;h<t;h++){let u=a+(Cs()-.5)*c,d=o*(.4+Cs()*.9),m=f*(.75+Cs()*.25);n.fx.push({can:!0,icon:h%6===5?"can3":h%3?"can1":"can0",x:e.x+(Cs()-.5)*.3,z:e.z+(Cs()-.5)*.2,y:(e.y||0)+i+Cs()*s,vx:i2(u)*d,vz:-s2(u)*d,vy:r*Cs(),rot:Cs()*6,size:.3+Cs()*.05,life:m,ttl:m})}n.audio("cans",.5)}function cg(n,e,t){let{room:i}=n;e.vy-=9.5*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;for(let o of["x","z"])o2(e[o])>i[o]&&(e[o]=Math.sign(e[o])*i[o],e["v"+o]*=-.5);let s=Ke(i,e.x,e.z,0,e.y+.2)+e.size*.33;if(e.rot-=a2(e.vx,e.vz)*(Math.sign(e.vx)||1)*t*(e.y>s+.02?4:7),e.y>s)return;e.y=s,e.icon=e.icon==="can0"?"can1":e.icon,e.vy<-1.6&&(n.clatter??-1)<n.time-.07&&(n.clatter=n.time,n.audio("clink",.1,.8+Cs()*.7)),e.vy=e.vy<-.8?-e.vy*.42:0;let r=e.vy?.82:Math.exp(-t*1.1);e.vx*=r,e.vz*=r}var{sin:wf,cos:Tf,PI:Wd,random:Ti,exp:l2,min:c2,round:Mf}=Math,fg=520,pt=(n,e)=>n+(e-n)*Ti();function Xe(n,e,t,i={}){if(n.fx.length>fg)return;let s=i.ttl??.6,r={mote:e,x:t.x,y:(t.y||0)+(i.y||0),z:t.z,vx:0,vy:0,vz:0,g:0,drag:0,size:.3,grow:0,rot:0,spin:0,color:16777215,alpha:1,add:0,seed:Ti()*8,...i,life:s,ttl:s};return r.y=(t.y||0)+(i.y||0),n.fx.push(r),r}function hg(n,e){let t=n.drag?l2(-n.drag*e):1;n.vy-=n.g*e,n.vx*=t,n.vy*=t,n.vz*=t,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.rot+=n.spin*e,n.size+=n.grow*e,n.floor!==void 0&&n.y<n.floor&&n.vy<0&&(n.y=n.floor,n.vy*=-.38,n.vx*=.6,n.vz*=.6,n.spin*=.4)}function jt(n,e,t,{y:i=.1,speed:s=3,up:r=2.4,way:o=0,wide:a=2*Wd,color:c=16761418,size:f=.05,ttl:h=.55}={}){for(let u=0;u<t;u++){let d=o+(Ti()-.5)*a,m=s*pt(.3,1);Xe(n,"streak",e,{y:i,vx:wf(d)*m,vz:-Tf(d)*m,vy:r*pt(.2,1.1),g:8.5,floor:.02+(e.y||0),size:f*pt(.7,1.4),long:.05,color:u%4?c:16776160,add:1,ttl:h*pt(.5,1.1)})}}function Ai(n,e,t,{y:i=.2,wide:s=.7,rise:r=1.2,tall:o=.4,color:a=16752686,ttl:c=1.5,size:f=.035}={}){for(let h=0;h<t;h++)Xe(n,"pixel",{x:e.x+pt(-s,s),y:e.y,z:e.z+pt(-.25,.35)},{y:i+Ti()*o,vx:pt(-.5,.5),vz:pt(-.3,.6),vy:r*pt(.5,1.5),g:-.25,drag:.6,wave:pt(1,3),size:f*pt(.6,1.6),spin:pt(-4,4),color:h%5?a:16772250,add:1,ttl:c*pt(.5,1.1)})}function yt(n,e,t,{y:i=.3,wide:s=.4,tall:r=.3,rise:o=.7,out:a=.5,color:c=5722218,alpha:f=.62,size:h=.6,grow:u=.9,ttl:d=1.3,add:m=0,z:l=.2}={}){for(let x=0;x<t;x++){let p=Ti()*2*Wd;Xe(n,x%2?"smoke":"cloud",{x:e.x+pt(-s,s),y:e.y,z:e.z+pt(-l,l)},{y:i+Ti()*r,vx:wf(p)*a*Ti(),vz:Tf(p)*a*.6*Ti(),vy:o*pt(.5,1.3),drag:1.1,size:h*pt(.6,1.25),grow:u*pt(.6,1.2),rot:Ti()*6,spin:pt(-.7,.7),color:c,alpha:f*pt(.7,1),add:m,ttl:d*pt(.6,1.1)})}}function nn(n,e,t=1,i=16777215){Xe(n,"dust",e,{y:t*.47,size:t*1.05,ttl:.5+.12*t,color:i});for(let s=0;s<Mf(4*t);s++){let r=s%2?1:-1;Xe(n,"smoke",e,{y:.1*t,vx:r*pt(.6,2.2)*t,vz:pt(-.4,.6),vy:pt(.1,.5),drag:3.2,size:.24*t*pt(.7,1.3),grow:.55*t,rot:Ti()*6,color:13480589,alpha:.5,ttl:pt(.4,.75)})}}function Wn(n,e,{y:t=.9,size:i=2.4,ring:s=!0,hot:r=16757322}={}){Xe(n,"blast",e,{y:t,size:i,rot:pt(-.3,.3),ttl:.62}),Xe(n,"glint",e,{y:t,size:i*1.9,grow:i*2,color:16769958,add:1,ttl:.2});for(let o=0;o<3;o++){let a=o*2.1+Ti(),c=i*.3;Xe(n,"blast",{x:e.x+Tf(a)*c,y:e.y,z:e.z+.05},{y:t+wf(a)*c*.8,size:i*pt(.4,.62),rot:Ti()*6,ttl:pt(.42,.7),wait:.05+o*.06})}jt(n,e,Mf(12*i),{y:t,speed:4.6,up:4.4,color:r,size:.06,ttl:.8}),yt(n,e,Mf(3*i),{y:t*.8,wide:i*.25,size:i*.34,rise:.9,out:1.4,ttl:1.25,color:3880004}),Ai(n,e,Mf(7*i),{y:t*.6,wide:i*.35,tall:i*.4,ttl:1.7}),s&&n.fx.length<=fg&&n.fx.push({shock:!0,small:i*.8,x:e.x,z:e.z,y:e.y||0,life:.365,ttl:.365})}function kn(n,e,{y:t=.9,size:i=1.7,n:s=1,color:r=16777215}={}){for(let o=0;o<s;o++)Xe(n,"zap",{x:e.x+pt(-.12,.12)*i,y:e.y,z:e.z+.04},{y:t+pt(-.1,.1)*i,size:i*pt(.75,1.15),rot:Ti()*6,color:r,ttl:pt(.07,.15),fps:26});Xe(n,"glint",e,{y:t,size:i*1.25,color:8379647,alpha:.55,add:1,ttl:.09})}function Af(n,e){Xe(n,"flare",e,{size:.95,spin:2,color:15989759,add:1,ttl:.17}),Xe(n,"glint",e,{size:1.7,color:13625855,alpha:.8,add:1,ttl:.12})}function ei(n,e,t,{y:i=1.6,colors:s=[16765503,16732043,5235711,16774870],up:r=2.6,out:o=1.8}={}){for(let a=0;a<t;a++){let c=Ti()*2*Wd,f=o*pt(.3,1);Xe(n,"pixel",e,{y:i,vx:wf(c)*f,vz:Tf(c)*f*.6,vy:r*pt(.3,1.2),g:3.4,drag:1.1,flip:pt(8,17),size:pt(.05,.1),spin:pt(-7,7),color:s[a%s.length],floor:.03+(e.y||0),ttl:pt(1,2)})}}function yo(n,e,t,i,s){let r=n.pots??={};for(r[e]=c2(6,(r[e]||0)+t*i);r[e]>=1;r[e]--)s()}var{sin:as,cos:ls,PI:Il,random:Is,min:pg,max:BE,floor:mg,round:gg,hypot:f2}=Math,et=(n,e)=>n+(e-n)*Is(),xg=n=>n[mg(Is()*n.length)],ug={gal:[9416268,15332095,4017962],elad:[5232304,3835647,16777215],michael:[15776094,16768924,12153900],sean:[11992892,16766011,3029806],daniel:[16732043,5235711,16765503],yehuda:[16747050,16765803,8072982],tal:[16180164,14164778,3808018],yaron:[16777215,16751574,14891835],yariv:[16774870,4845784,16732011],amir:[6290687,16752686,14209730],sasson:[16766023,16773296,2236962]},yg=n=>ug[n.type]||ug.yariv,Rf=n=>({x:n.x,z:n.z}),Cf=(n,e)=>pg(1,.34+.15*f2(e.x-n.p.x,e.z-n.p.z));function h2(n,e,t){let i=n.fx.length;t();for(let s=i;s<n.fx.length;s++)n.fx[s].wait=(n.fx[s].wait||0)+e}var vg=(n,e,t,i=0)=>({x:n.x+as(e)*t+ls(e)*i,z:n.z-ls(e)*t+as(e)*i});function Xd(n,e,t,i,s){let r=Rf(e);Xe(n,"glint",r,{y:i,size:.4+.05*t,grow:2.4,color:s,alpha:.8,add:1,ttl:.15});for(let o=0;o<t;o++){let a=Is()*2*Il,c=et(.7,2.6);Xe(n,o%3?"streak":"pixel",r,{y:i,vx:as(a)*c,vz:ls(a)*c,vy:et(-.2,3),g:6.5,size:o%3?et(.035,.06):et(.04,.085),long:o%3?.05:0,spin:et(-8,8),flip:o%3?0:et(6,14),color:o%4?s:16777215,add:o%3?1:.4,ttl:et(.24,.5)})}}function _g(n,e,t,i,s,r){let o=Rf(t),a=Math.atan2(n.p.x-e.x,e.z-n.p.z);jt(n,o,r?11:s>=25?8:2,{y:i,way:a,wide:2.4,speed:r?5:3.4,up:r?3.6:2.4,color:r?16765503:16771504,size:r?.055:.04,ttl:.4}),!(!r&&s<25)&&(Xe(n,"ring",o,{y:i,size:.3,grow:r?9:6,color:r?16767083:16777215,add:1,ttl:.17}),ei(n,o,r?7:4,{y:i,colors:yg(e),up:3,out:2.6}),e.type==="amir"&&kn(n,o,{y:i,size:.9}))}function bg(n,e){let t=Rf(e),i=Cf(n,e);t.y=e.y,h2(n,.02,()=>{Wn(n,{...t,z:t.z-.12},{y:.9,size:2.3*i,hot:16734780}),Ai(n,t,26,{wide:1,tall:1.4,rise:2.2,color:16734766,ttl:1.6});for(let s=0;s<9;s++)Xe(n,"flame",{x:t.x+(s-4)*.24,y:t.y,z:t.z-.1},{y:.4+.1*Is(),size:et(.7,1.15),vy:et(.3,.9),ttl:et(.4,.8),mirror:s%2,layer:-1});e.type==="amir"&&kn(n,t,{y:1.1,size:2.8,n:4})})}function Sg(n,e){let t={x:e.x,y:e.y,z:e.z-.1};Wn(n,t,{y:1.2,size:2*Cf(n,e),hot:16752688,ring:!1}),yt(n,t,12,{y:1.2,wide:.5,rise:1.5,size:.6,color:4866902,ttl:1.6}),ei(n,t,14,{y:1.4,colors:[16777215,16774870,16765503],up:4})}function qd(n,e){let t={x:e.x,y:e.y,z:e.z-.15};Wn(n,t,{y:1,size:2.7*Cf(n,e),ring:!1}),Xe(n,"ring",t,{y:1,size:.6,grow:16,color:16771512,add:1,ttl:.32}),ei(n,t,34,{y:1.2,colors:yg(e),up:5,out:3.2}),e.type==="amir"&&kn(n,t,{y:1.2,size:3.2,n:6})}function aa(n,e,t=1.9){let i=Ke(n.room,e.x,e.z,0,e.y+.05),s={x:e.x,y:i,z:e.z+.06};nn(n,s,t),yt(n,s,gg(t*4),{y:.05,wide:.7,tall:.1,rise:.25,out:2.4,size:.42,color:13480589,alpha:.4,ttl:.9})}function Mg(n,e){let t={x:e.x,y:0,z:e.z},i=e.height*.55;Wn(n,t,{y:i,size:1.55*Cf(n,e),ring:!1,hot:e.loot?3668479:16747068}),yt(n,t,6,{y:.2,wide:e.r,rise:.8,size:.5,color:5985128}),ei(n,t,12,{y:i,colors:[3761540,10865884,4386524,e.loot?3668479:16741964],up:4.4,out:3})}function wg(n,e){let t={x:e.tx,y:e.ty,z:e.tz};if(!e.puddle&&!e.can){nn(n,t,pg(1.5,e.r*.75)),jt(n,t,8,{y:.15,speed:3.4,up:3.4});return}let i=e.puddle?10481663:16180164;Xe(n,"ring",t,{y:.25,size:.3,grow:e.r*4,color:i,add:.6,ttl:.28});for(let s=0;s<16;s++){let r=Is()*2*Il,o=et(.8,3);Xe(n,"streak",t,{y:.1,vx:as(r)*o,vz:ls(r)*o,vy:et(2,4.6),g:10,floor:.03,size:et(.04,.08),long:.045,color:s%3?i:16777215,add:.35,ttl:et(.4,.7)})}yt(n,t,4,{y:.15,wide:e.r*.4,rise:.6,size:.35,color:i,alpha:.5,ttl:.6})}function Yd(n,e,t){let i=Rf(e);Xe(n,"ring",i,{y:e.y,size:.2,grow:6.5,color:t,add:1,ttl:.2}),Xe(n,"flare",i,{y:e.y,size:.8,spin:4,color:16777215,add:1,ttl:.12})}function Zd(n,e=8387839,t=1){let{p:i}=n,s={x:i.x+as(i.a)*1.5,z:i.z-ls(i.a)*1.5},r=i.y+.84+Math.tan(i.pitch)*1.5;Xe(n,"ring",s,{y:r,size:.35*t,grow:9*t,color:e,add:1,ttl:.26}),Xe(n,"ring",s,{y:r,size:.1,grow:6*t,color:16777215,add:1,ttl:.2,wait:.05}),jt(n,s,gg(12*t),{y:r,speed:3.6,up:3,color:e,size:.03,ttl:.4})}function Tg(n,e,t=1){for(let i=0;i<9;i++){let s=i*.7+Is()*.3,r=et(1.6,2.8)*t;Xe(n,"smoke",{x:e.x+as(s)*.5,y:e.y,z:e.z-ls(s)*.5},{y:.08,vx:as(s)*r,vz:-ls(s)*r,vy:.25,drag:3,size:.25*t,grow:.7,rot:Is()*6,color:13480589,alpha:.42,ttl:et(.35,.6)})}}function u2(n,e){let t=vg(e,e.aim,.42,-.2*(e.turn||1)),i={...t,y:e.y},s=1.02;switch(e.type){case"amir":kn(n,i,{y:s,size:.95}),ei(n,i,3,{y:s,colors:[16777215,15332095],up:3});break;case"sean":kn(n,i,{y:s,size:.8}),jt(n,i,4,{y:s,color:11992892,way:e.aim,wide:1.6});break;case"yehuda":for(let r=0;r<3;r++)Xe(n,"flame",{x:e.x+(r-1)*.4,y:e.y,z:e.z-.12},{y:.45,size:et(.6,.9),vy:.8,ttl:.4,layer:-1});Ai(n,i,6,{y:.8,rise:1.8,ttl:.9}),yt(n,{...i,z:e.z-.2},2,{y:1,size:.35,ttl:.7,color:7038066});break;case"tal":for(let r=0;r<9;r++)Xe(n,"pixel",i,{y:s+.2,vx:as(e.aim)*et(.4,2)+et(-.8,.8),vz:-ls(e.aim)*et(.4,2),vy:et(1,3.4),g:7,size:et(.04,.09),color:r%3?16180164:16777215,add:.2,ttl:et(.3,.6)});break;case"michael":Xe(n,"ring",i,{y:s,size:.25,grow:6,color:16767083,add:1,ttl:.2}),jt(n,i,6,{y:s,way:e.aim,wide:1.1,speed:4.4,color:16761418});break;case"yaron":Xe(n,"flare",i,{y:s,size:.8,spin:5,color:16777215,add:1,ttl:.12}),jt(n,i,5,{y:s,way:e.aim,wide:.9,speed:5,color:16757730});break;default:Xd(n,i,5,e.y+s,e.data?.color??16774870)}}function d2(n,e){let t={...vg(e,e.aim,.17,-.54),y:e.y};Xe(n,"flare",t,{y:1.04,size:.95,rot:Is(),color:16767370,add:1,ttl:.07}),jt(n,t,5,{y:1.04,way:e.aim,wide:.7,speed:6,up:1.4,ttl:.25}),yt(n,t,1,{y:1.08,wide:.02,rise:.6,size:.2,color:12433094,alpha:.4,ttl:.6}),Xe(n,"pixel",t,{y:1,vx:-ls(e.aim)*et(1,2),vz:-as(e.aim)*et(1,2),vy:et(1.8,2.8),g:9,floor:.04,spin:et(9,18),size:.055,w:.09,h:.04,color:16762173,ttl:1.1})}var dg=[16732043,5235711,16765503,12946431];function p2(n,e){for(let t=0;t<5;t++)Xe(n,"note",{x:e.x+et(-.5,.5),y:e.y,z:e.z-.1},{y:et(.8,1.5),vx:et(-1.5,1.5),vy:et(.8,1.9),drag:.7,wave:2,size:et(.2,.34),spin:et(-1.5,1.5),color:dg[t%4],ttl:et(.7,1.2)});Xe(n,"ring",{x:e.x,y:e.y,z:e.z-.1},{y:.95,size:.5,grow:8,color:xg(dg),add:.9,ttl:.26})}function Ef(n,e){let t=n.was??={},i=n[e]||0,s=i>(t[e]||0)+.02;return t[e]=i,s}function Ag(n,e,t){let i={x:e.x,y:e.y,z:e.z},s=(o,a,c)=>yo(e,o,a,t,c);Ef(e,"strike")&&u2(n,e),Ef(e,"muzzle")&&d2(n,e),Ef(e,"pulse")&&p2(n,e),Ef(e,"release")&&(jt(n,i,8,{y:1.1,way:e.aim,wide:1,speed:5,color:9431551}),Xe(n,"ring",i,{y:1.1,size:.3,grow:6,color:9431551,add:1,ttl:.2}));let r=mg((e.stride||0)*2);if(r!==e.soles&&e.speed>.4&&!e.flight){e.soles=r;let o=e.type==="amir"?1:e.enraged?.5:.34;o===1?nn(n,{...i,z:e.z+.05},.62):yt(n,i,2,{y:.05,wide:.12,tall:.02,rise:.3,out:.9,size:o*.62,grow:.5,color:13480589,alpha:.5,ttl:.45})}if(e.burnt>0){s("fumes",13,()=>yt(n,i,1,{y:1.35,wide:.22,rise:1.3,out:.4,size:.4,color:5524576,alpha:.6,ttl:1.2})),s("hair",9,()=>Xe(n,"flame",{x:e.x+et(-.24,.24),y:e.y,z:e.z-.05},{y:1.42,size:et(.3,.5),vy:.5,ttl:.4,mirror:Is()<.5}));return}if(e.flight){e.type==="amir"?(s("jet",46,()=>Xe(n,"flame",{x:e.x+xg([-.34,.34]),y:e.y,z:e.z-.05},{y:-.12,size:et(.45,.75),rot:Il,vy:-1.4,ttl:.22,layer:-1})),s("trail",26,()=>yt(n,i,1,{y:-.1,wide:.35,rise:-.6,size:.42,color:9209504,ttl:.8}))):s("wind",34,()=>Xe(n,"streak",{x:e.x+et(-.45,.45),y:e.y,z:e.z-.1},{y:et(.2,1.6),vy:et(-3,-1.4),size:.03,long:.12,color:15332095,alpha:.55,add:1,ttl:.22,layer:-1}));return}if(e.rush>0){s("skid",44,()=>yt(n,i,1,{y:.06,wide:.3,rise:.5,out:.8,size:.34,color:13480589,alpha:.6,ttl:.6})),s("scrape",50,()=>jt(n,i,1,{y:.04,way:e.aim+Il,wide:1,speed:3.4,up:1.8}));return}if(e.enraged&&(s("temper",8,()=>Ai(n,{...i,z:e.z-.15},1,{y:.1,wide:.6,rise:1.4,tall:.9,color:16738862,ttl:1.1})),e.type==="amir"&&s("short",1.7,()=>kn(n,{x:e.x+et(-.6,.6),z:e.z-.1,y:e.y},{y:et(.5,1.7),size:.7}))),e.wind>0&&e.delay){let o=1-e.wind/e.delay;s("inhale",10+34*o,()=>{let a=Is()*2*Il,c=et(.9,1.35),f=et(.22,.34);Xe(n,"streak",{x:e.x+ls(a)*c,y:e.y,z:e.z-.12},{y:1+as(a)*c*.8,vx:-ls(a)*c/f*.8,vy:-as(a)*c*.64/f,size:.028,long:.05,color:e.enraged?16738890:e.data?.color??16767370,alpha:.35+.5*o,add:1,ttl:f,layer:-1})})}}var m2={s5:16742958,s11:16742958,s1:16765503,s8:16765503,s14:12946431,s13:16752686,s3:16769162};function Eg(n,e,t){let i=m2[e.icon];!i||e.fake||e.wait>0||n.fx.length>330||yo(e,"trail",e.icon==="s5"||e.icon==="s11"?20:11,t,()=>Xe(n,"pixel",{x:e.x+et(-.08,.08),z:e.z+et(-.08,.08)},{y:e.y+et(-.08,.12),vx:-e.vx*.12,vz:-e.vz*.12,vy:et(.2,.9),drag:.8,size:et(.03,.06),spin:et(-5,5),color:i,add:1,ttl:et(.3,.55),layer:-1}))}var g2={gal:[[-2.7,-.23,1.34],[2.7,-.23,1.34],[-4.18,3,1.12],[4.18,3,1.12],[-1,-3.65,1.23],[1,-3.65,1.23]],elad:[[-2.52,-.58,1.2],[2.6,.14,1.22],[-3.68,2.96,1.39],[3.5,-3.36,1.39],[-.6,-4.69,1.23],[.6,5.08,1.1]],michael:[[-2.49,-.45,1.08],[2.49,-.45,1.08],[-3.34,3.28,1.13],[3.34,3.28,1.13]],sean:[[-2.75,-.4,1.31],[-4.15,-.4,1.31],[2.86,.17,1.28],[4.26,.17,1.28],[-1.84,-3.85,1.18],[1.84,-3.85,1.18],[-2.41,4,1.08],[2.41,4,1.08]],daniel:[[-2.54,-.53,1.32],[2.54,-.53,1.32],[-4.51,-2.52,1.46],[4.51,-2.52,1.46],[-4.76,2.47,1.2],[4.76,2.47,1.2]],yehuda:[[-2.36,.12,1.2],[2.36,-.47,1.2],[-2.36,-1.18,1.2],[2.36,-1.77,1.2],[-2.6,4.05,1.27],[3.5,4.05,1.27],[0,-5.1,1.36]],tal:[[-2.49,-.12,1.33],[2.49,-.12,1.33],[-2.14,-3.89,1.33],[2.14,-3.89,1.33],[-2.14,4.25,1.33],[2.14,4.25,1.33]],yaron:[[-3.28,-.52,1.16],[3.28,-.52,1.16],[0,-3.85,1.12],[-4.76,2.5,1.07],[4.76,2.5,1.07]],amir:[[-2.6,-.3,1.3],[2.6,-.3,1.3],[-4.7,3.1,1.2],[4.7,3.1,1.2],[-2.2,-4.4,1.25],[2.2,-4.4,1.25],[0,5.4,1.2]],yariv:[[-2.7,-.54,1.32],[2.65,.07,1.34],[-4.41,-3.29,1.23],[4.41,3.41,1.23],[1.43,-4.69,1.28],[-1.43,4.99,1.28],[-4.62,2.43,1.25],[4.62,-2.43,1.25]]},{abs:Nr,min:Pl,max:kr,sin:Rg,cos:Cg,hypot:Ig}=Math;function Pg(n){let e=lg(n);e.blocks=g2[n].map(([t,i,s],r)=>({x:t,z:i,r:s/2,rx:s/2,rz:s/2,height:kr(1.13,s*.94),hp:3,loot:r%2,flash:0,drop:!1})),e.solids=[...e.blocks,...e.terrain];for(let t of e.prizes)t.y=Ke(e,t.x,t.z);return e}function If(n,e,t,i,s,r=0,o=0,a=.865+(e.y||0)){let c=null;for(let f of n.solids){if(!f.solid&&!f.hp)continue;let h=f.x-e.x,u=f.z-e.z,d=f.rx+r,m=f.rz+r,l=0,x=s;if(Nr(t)<1e-7){if(Nr(h)>d)continue}else{let v=h/t,S=d/Nr(t);l=kr(l,v-S),x=Pl(x,v+S)}if(Nr(i)<1e-7){if(Nr(u)>m)continue}else{let v=u/i,S=m/Nr(i);l=kr(l,v-S),x=Pl(x,v+S)}if(l>x||x<1e-4)continue;let p=a+l*o,g=xo(f,e.x+l*t,e.z+l*i);if(p>g){let v=(f.ax||0)*t+(f.az||0)*i-o;if(v<=0||(l+=(p-g)/v,l>x||a+o*l>f.height+.001))continue}a+l*o<0||(c=f,s=l)}return c?{block:c,range:s}:null}function Qt(n,e,t,i=0,s=.865+(e.y||0),r=.865+(t.y||0)){return If(n,e,t.x-e.x,t.z-e.z,1,i,r-s,s)}var Jd=n=>n.tune.pierce?{solids:n.room.terrain}:n.room;function vo(n){let{p:e}=n;return If(Jd(n),e,Rg(e.a),-Cg(e.a),48,0,Math.tan(e.pitch))}function Ps(n,e,t,i){if(e.solid){n.burst(i,null,3,i.y??.8,16764543);return}if(e.hp){if(e.flash=.126,e.hp=kr(0,e.hp-t),e.hp){n.audio("clink",.31,1.17),n.burst(i,null,4,.87,16763751);return}e.drop=!0,e.at=n.time,n.fx.push({shock:!0,x:e.x,z:e.z,life:.365,ttl:.365});for(let s of n.living)n.result||Ig(s.x-e.x,s.z-e.z)>=2.28||(n.hurt(36*n.tune.power,!0,s),s.exposed=.89,n.result||n.pop("CHAIN REACTION!   \u2212"+Math.round(36*n.tune.power),.72));n.audio("crash",.42,1.37),Mg(n,e),e.loot&&n.data.id==="tal"&&tr(n,e,9,{y:e.height*.5,up:4,out:2.4});for(let s=0;s<11;s++){let r=s*2.4,o=.56+s%4*.45;n.fx.push({x:e.x,z:e.z,y:e.height*.61,vx:o*Rg(r),vz:o*Cg(r),vy:s%5*.53,chip:!0,life:.55,ttl:.55})}n.shake=kr(.038,n.shake)}}function _o(n,e,t,i){let{room:s}=n;for(let r of["x","z"]){let o=r==="x"?t:i,a=r==="x"?"z":"x";if(!o)continue;let c=Pl(s[r],kr(-s[r],e[r]+o));for(let f of s.solids){if(!f.solid&&!f.hp)continue;let h=f["r"+r]+.29;if(Nr(e[a]-f[a])>=f["r"+a]+.29||Nr(c-f[r])>=h)continue;let u=xo(f,r==="x"?c:e.x,r==="z"?c:e.z,.29);if(e.y>=u-(e.grounded&&f.solid?.21:.01))continue;if(n.rush&&!f.solid){Ps(n,f,3,e);continue}let d=f[r]-Math.sign(o)*(h+1e-5);c=o>0?kr(e[r],d):Pl(e[r],d)}e[r]=c}}function Lg(n,e){for(let t of n.room.blocks)if(t.flash=kr(0,t.flash-e),!(n.p.y>1.12||!t.drop||Ig(t.x-n.p.x,t.z-n.p.z)>1.16))if(t.drop=!1,n.audio("upgrade",.52,t.loot?1.45:1.12),n.ammo=n.cap,n.reload=0,n.dash=0,!t.loot&&n.hp<n.maxHP){let i=Pl(24,n.maxHP-n.hp);n.hp+=i,n.pop("+"+i+" HP   /   RELOADED")}else n.boost=4,n.pop("OVERTIME   /   RAPID FIRE")}var{abs:$d,atan2:x2,sin:y2,cos:v2,min:Kd,max:Ll,hypot:_2}=Math,la=(n,e)=>_2(n.x-e.x,n.z-e.z),jd=({x:n,y:e,z:t})=>({x:n,y:e,z:t}),Qd=.82,ca=(n,e,t)=>Qt(n,e,t,.16,3,3);function Pf(n){let{room:e,boss:t}=n;n.queued=[],n.shots=[],n.zones=[],t.preview=null,t.wind=t.rush=t.recover=t.strike=t.speed=0,t.move="",t.echo=null,t.summon=1.65,n.talker=t,n.banter=`Jesse, fetch
their badge!`,n.talk=1.37;let i=t.x;ca(e,t,t)&&(i-=Math.sign(i)*1.45);let s=n.jesse={x:i,z:t.z,y:Ke(e,i,t.z),side:-1,mark:null};ep(n,s)}function ep({room:n,p:e,boss:t},i){let s=x2(t.x-e.x,e.z-t.z),r;for(let o of[.29,-.29,.68,-.68,1.18,-1.18,1.75,-1.75,2.36,-2.36,2.87,-2.87]){let a=s+i.side*o,c=e.x+y2(a)*3.8,f=e.z-v2(a)*3.8;if($d(c)>n.x||$d(f)>n.z)continue;let h={x:c,z:f,y:Ke(n,c,f)};if(!(ca(n,h,e)||ca(n,i,h))){r=h;break}}r||(r=[{x:0,z:i.z},{x:i.x,z:0},{x:0,z:0}].filter(o=>la(o,i)>1&&!ca(n,i,o)).sort((o,a)=>la(o,e)-la(a,e))[0]||jd(i),r.y=Ke(n,r.x,r.z)),i.from=jd(i),i.to=r,i.mode="run",i.t=0,i.duration=Ll(.55,la(i,r)/8.3)}function b2(n,e){let{room:t,p:i}=n,s=la(e,i);if(s>6.3||s<1.85||ca(t,e,i))return ep(n,e);e.mark={x:i.x,z:i.z,y:Ke(t,i.x,i.z,.29,i.y+.05),r:1.6},e.mode="warn",e.t=0,e.duration=Qd,e.airTime=.42+.037*s,n.audio("jesse",.64,1.05)}function Lf(n){return(n.mode==="warn"?Qd*(1-n.t)+n.airTime:n.airTime*(1-n.t))/(Qd+n.airTime)}function tp(n){let e=n.jesse?.mark,t=n.p;return!!e&&la(e,t)<e.r&&$d(t.y-e.y)<.88&&!ca(n.room,e,t)}function zg(n){n.mode="sit",n.mark=null,n.t=0}function np(n,e){let t=n.jesse,i=()=>Ke(n.room,t.x,t.z);if(t.mode==="sit"){t.y=Ll(i(),t.y-6*e);return}t.t=Kd(1,t.t+e/t.duration);let{t:s,mode:r,from:o,to:a}=t;if(t.mark&&(t.mark.y=Ke(n.room,t.mark.x,t.mark.z,.29,t.mark.y+.01)),r==="run"||r==="pounce"){t.x=o.x+(a.x-o.x)*s,t.z=o.z+(a.z-o.z)*s,r==="run"&&yo(t,"paws",9,e,()=>yt(n,t,1,{y:.05,wide:.1,tall:.02,rise:.3,out:.7,size:.2,color:13480589,alpha:.45,ttl:.4}));let f=4*s*(1-s);if(r==="pounce")t.y=Ll(i(),o.y+(a.y-o.y)*s+.81*f);else{let h=Kd(1,s+.14/t.duration),u=Ke(n.room,o.x+(a.x-o.x)*h,o.z+(a.z-o.z)*h);t.y=Ll(i(),t.y-6*e,Kd(t.y+10*e,u))}}else t.y=Ll(i(),t.y-6*e);if(s<1)return;if(r==="rest"){t.side*=-1,ep(n,t);return}if(r==="run"){b2(n,t);return}if(r==="warn"){t.mode="pounce",t.from=jd(t),t.to=t.mark,t.duration=t.airTime,t.t=0,n.audio("hop",.39,1.35);return}let c=tp(n)&&!n.shield&&!n.rush&&!n.protection;t.mark=null,t.mode="rest",t.t=0,t.duration=1.24,t.hug=c,n.burst(t,null,9,t.y+.14,16742075),nn(n,{x:t.x,y:i(),z:t.z},.9),n.audio("land",.34,1.47),c&&(n.damage(12,!1,o),n.result||n.pop("MANDATORY CUDDLE!",.89))}var Zi=[{id:"gal",title:"Alternate-Week Dictator",room:"The throne room",wall:0,color:"#ffc64a",base:"#36174e",icon:"gag3",emblem:4,line:"\u201COne week I report for duty. The next week you report to me.\u201D",tip:"Dodge the stamp. When Gal gets called up for miluim, duck behind a crate to block the M16.",ko:"Gal is out of office. For urgent matters, contact Gal.",loss:"Your request to win was declined by Gal, then escalated to Gal.",moves:["stamp","saucers","stamp","soda"],enrage:"He\u2019s still green on Teams."},{id:"elad",title:"Head of Global Denial",room:"The edge of the world",wall:1,color:"#65ffe2",base:"#093147",icon:10,emblem:10,line:"\u201CThe horizon is flat. I checked with the ruler in PowerPoint.\u201D",tip:"Shoot Earth back at Elad or jump the disc. Watch for the return trip.",ko:"Elad has requested a rematch on a two-dimensional engine.",loss:"You fell off the edge. Elad just got 58 more minutes of material.",moves:["ruler","horizon","discs","return"],enrage:"He\u2019s got a backup Earth."},{id:"michael",title:"The Phuket Clinch",room:"Koh No Carbs",wall:2,color:"#ffc540",base:"#8e3224",icon:11,emblem:"gag5",line:"\u201CI moved to Thailand to fight. Do you know how hard it is to dodge rice?\u201D",tip:"Lure his punch into a red pad, then hit him with the Panini while he\u2019s stunned.",ko:"The judges award the fight to a slice of sourdough. Michael appeals on net carbs.",loss:"Michael logged you as 0 g carbs and 38 g protein.",moves:["clinch","bread","clinch","combo"],enrage:"Someone put sugar in the marinade."},{id:"sean",title:"The Token Incinerator",room:"The $50,000 egg",wall:3,color:"#aaff46",base:"#143e42",icon:"gag0",emblem:2,line:"\u201CI told the AI to hide an Easter egg. It hid the invoice instead.\u201D",tip:"Shoot the gold eggs back at Sean before they hatch into angry chickens.",ko:"Sean has hit the free tier. His next comeback is available in 23 hours.",loss:"Sean billed this attempt to your cost center.",moves:["hatch","prompt","hatch","eggs"],enrage:"He found another API key."},{id:"daniel",title:"One-Man Jam Band",room:"Six slots \u2022 Six strings",wall:4,color:"#ffa742",base:"#501c22",icon:3,emblem:"gag1",line:"\u201CThe band broke up. I\u2019m still in both group chats.\u201D",tip:"Jump over guitar waves. Keep moving through all four drum hits.",ko:"Daniel fired the drummer. The guitarist is taking it personally.",loss:"You asked for a little less volume. He added a second drummer.",moves:["riff","fill","solo","encore"],enrage:"Creative differences with himself."},{id:"yehuda",title:"Steakholder Review",room:"Border control \u2022 Ribeye",wall:5,color:"#90e6ff",base:"#203750",icon:5,emblem:"gag6",line:"\u201CThe steak has papers. Where did the cow spend the summer of 2019?\u201D",tip:"Shoot the kosher certificates back at Yehuda. Jump the scanner beams and dodge the steaks.",ko:"Yehuda cleared the cow. The grill has been called in for a second interview.",loss:"Nice certificate. Now bring the original, signed by the cow.",moves:["papers","scan","steak","cross"],enrage:"He needs the original. In triplicate."},{id:"tal",title:"Platinum by Birth",room:"Seat 1A \u2022 Private airspace",wall:6,color:"#ffe29a",base:"#553348",icon:9,emblem:"gag4",line:"\u201CWhat do you mean, shared server? I\u2019ll buy the other half.\u201D",tip:"Stay off the red carpet. When it rains cans, keep moving, and shoot the ones that roll.",ko:"Tal accepted second place after confirming the lounge stocks Coke Zero.",loss:"You have been upgraded to a later flight.",moves:["carpet","cans","upgrade","fizz"],enrage:"Somebody handed him a regular one. With sugar."},{id:"yaron",title:"Return to Sender",room:"Lux Invitational",wall:8,color:"#ff87ce",base:"#272360",icon:"gag8",emblem:7,line:"\u201CCall it ping-pong one more time. Menash, book Lux. He\u2019s paying.\u201D",tip:"Fire at the ball to return a serve. Miss and it can still get you on the bounce.",ko:"Yaron insists that was warm-up. Lux insists a reservation is a reservation.",loss:"The score is love\u2013eleven. The bill is yours.",moves:["serve","smash","rally","serve"],enrage:"Somebody said ping-pong."},{id:"yariv",title:"The Five-Minute Sync",room:"Conference room 09",wall:7,color:"#61ffe2",base:"#173149",icon:"meeting",emblem:"meeting",line:"\u201CI booked an hour in case the five minutes run over.\u201D",tip:"Dodge the invites and reply-all volleys. Yariv also delegates attacks to his team.",ko:"Yariv left the meeting on one foot. Jesse made you the host.",loss:"Meeting extended by 15 minutes. This event repeats forever.",moves:["sync","handover","replyAll","fetch"],enrage:"\u201CYou declined the invite. I\u2019ve sent Jesse in person.\u201D",phaseTip:"Dodge Jesse\u2019s pounce. Your shots pass right through her. Keep firing at Yariv!"}],fa={id:"amir",title:"Autonomous Machine for Imaginary Results",room:"The server cathedral",wall:9,color:"#ff9a3d",base:"#1c1440",icon:"s2",emblem:"s14",line:"\u201CI read the whole group chat. I have some feedback.\u201D",tip:"It throws tasks at you. Shoot the blue-ringed ones back. When it hallucinates, only three of the seven shots are real.",ko:"A.M.I.R. has reached its usage limit. It resets when the hair does.",loss:"Great question! You lost. Would you like me to do that again?",moves:["tasks","hallucinate","paperJam","copy"],enrage:"It found the archive.",phaseTip:"It copies faster now. Solid shots hurt. See-through ones are made up."},xn=[...Zi,fa],Ls=Zi.map(n=>n.id),Dg={burst:"M16 \u2022 Miluim",sweep:"Covering fire",stamp:"Leave denied",saucers:"Alien offsite",soda:"Soda on tap",ruler:"Flat Earth",discs:"Parallel worlds",return:"Triple orbit",clinch:"Superman punch",bread:"Bread uppercut",combo:"Three-piece combo",hatch:"Nested prompts",prompt:"Token overflow",eggs:"Shell script",riff:"Power chords",fill:"Drum fill",solo:"Guitar solo",encore:"Encore",scan:"Meat inspection",steak:"Ribeye express",cross:"Cross-examination",papers:"\u05EA\u05E2\u05D5\u05D3\u05D5\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA",carpet:"Red carpet",cans:"Zero sugar, zero mercy",fizz:"Vintage volley",upgrade:"Priority boarding",serve:"Power serve",smash:"Match point",rally:"Best of 99",sync:"Recurring invite",handover:"614-page handover",replyAll:"Reply all",fetch:"Fetch!",paperJam:"Paper jam",tasks:"Quick tasks",horizon:"The edge",hallucinate:"Hallucination",copy:"Training data"};var S2=()=>({foeHP:1,foeTime:1,shotSpeed:1,hurt:1,lead:.55,combo:!1,bounce:0,size:1,spam:0,haze:!1,jesse:!1,noCover:!1,maxHP:100,power:1,panini:1,rate:1,cap:24,reload:1.04,run:1,dash:1.12,gravity:22,jump:8.6,charge:1,shieldTime:2.25,shieldStart:0,bolt:8,leech:0,regen:0,returns:1,reach:1,revive:0,dashHit:0,vacuum:0,pierce:!1,fetch:0,onlyPanini:!1}),Ji={casual:{name:"Casual Friday",blurb:"Slower shots, softer hits. Nobody aims ahead of you.",set(n){n.hurt*=.6,n.shotSpeed*=.84,n.foeTime*=1.16,n.foeHP*=.85,n.lead=0}},full:{name:"Full-time",blurb:"The way it was meant to be suffered.",set(){}},oncall:{name:"On call",blurb:"They aim where you\u2019re going to be. It\u2019s 03:00.",set(n){n.hurt*=1.3,n.shotSpeed*=1.17,n.foeTime*=.84,n.foeHP*=1.12,n.lead=1}}},Ni={gravity:{icon:10,name:"Imaginary gravity",blurb:"Somebody proved it isn\u2019t real. You float.",set(n){n.gravity*=.42}},dome:{icon:8,name:"The dome",blurb:"There\u2019s a dome. Every shot bounces off it.",set(n){n.bounce+=2}},espresso:{icon:13,name:"Double espresso",blurb:"Everyone is 25% faster. Including you.",set(n){n.shotSpeed*=1.25,n.foeTime*=.78,n.run*=1.2,n.dash*=.8,n.rate*=.86}},strike:{icon:0,name:"One strike",blurb:"One hit and you\u2019re out. Nothing personal.",set(n){n.maxHP=1,n.leech=n.regen=0}},glass:{icon:9,name:"Glass ceiling",blurb:"Everybody deals double damage.",set(n){n.hurt*=2,n.power*=2}},hotdesk:{icon:14,name:"Hot desking",blurb:"No crates. No cover. No assigned seating.",set(n){n.noCover=!0}},panini:{icon:3,name:"Carbs only",blurb:"You get the Panini. Just the Panini.",set(n){n.onlyPanini=!0,n.panini*=1.12}},dog:{icon:6,name:"Bring your dog",blurb:"Jesse joins the fight. She picks nobody\u2019s side.",set(n){n.jesse=!0}},daniels:{icon:5,name:"Three Daniels tall",blurb:"Bosses are huge. Easier to hit, harder to finish.",set(n){n.size*=1.45,n.foeHP*=1.3}},haze:{icon:12,name:"Somebody sprayed",blurb:"You can\u2019t see the far wall. That\u2019s what they want.",set(n){n.haze=!0}},atall:{icon:4,name:"@all",blurb:"Every attack tags everyone. The tags home in.",set(n){n.spam+=1}},tokens:{icon:1,name:"Token limit",blurb:"Half the magazine, 40% more damage.",set(n){n.cap=12,n.power*=1.4}}},ti={sick:{icon:0,name:"Sick day",blurb:"+20 max HP and a proper lie-down.",set(n){n.maxHP+=20},heal:45},battery:{icon:1,name:"AAA batteries",blurb:"+10 magazine, 35% faster reload. The whole bag is batteries.",set(n){n.cap+=10,n.reload*=.65}},prompt:{icon:2,name:"Golden prompt",blurb:"Power shot every 5 hits instead of 8.",set(n){n.bolt=5}},panini:{icon:3,name:"Extra filling",blurb:"The Panini deals 35% more damage.",set(n){n.panini*=1.35}},soda:{icon:4,name:"Soda tap",blurb:"Damage you deal heals you. Finally, in the kitchen.",set(n){n.leech+=.014}},steak:{icon:5,name:"5 kg entrec\xF4te",blurb:"+25% damage. You run 6% slower.",set(n){n.power*=1.25,n.run*=.94}},fetch:{icon:6,name:"Good girl",blurb:"Jesse runs down a boss every 9 seconds.",set(n){n.fetch=n.fetch?n.fetch*.6:9}},paddle:{icon:7,name:"It\u2019s table tennis",blurb:"Returned shots hit 60% harder and are easier to catch.",set(n){n.returns*=1.6,n.reach*=1.35}},island:{icon:8,name:"Auto-reply",blurb:"Survive one knockout. \u201CI am out of the office.\u201D",set(n){n.revive++}},bubbly:{icon:9,name:"Business class",blurb:"Board every fight with a full shield. It lasts longer too.",set(n){n.shieldStart=10,n.shieldTime+=.9}},flat:{icon:10,name:"No curvature",blurb:"Your shots fly straight through crates.",set(n){n.pierce=!0}},trainer:{icon:11,name:"Tiny Thai trainer",blurb:"Dash into a boss for 45 damage.",set(n){n.dashHit+=45}},vacuum:{icon:12,name:"Vacuum 3000",blurb:"Dashing sucks up every shot around you.",set(n){n.vacuum=M2(n.vacuum,2.1)}},coffee:{icon:13,name:"Coffee run",blurb:"Move 14% faster and dash 30% sooner.",set(n){n.run*=1.14,n.dash*=.7}},admin:{icon:14,name:"Admin rights",blurb:"Shield charges 70% faster.",set(n){n.charge*=1.7}},plant:{icon:15,name:"Office plant",blurb:"Slowly regrow HP. Nobody has ever watered it.",set(n){n.regen+=.62}}},{max:M2}=Math;function Ur({difficulty:n="full",conditions:e=[],perks:t=[]}={}){let i=S2();(Ji[n]||Ji.full).set(i);for(let s of t)ti[s]?.set(i);for(let s of e)Ni[s]?.set(i);return i}var{floor:zl,max:Df,round:zf,min:Ng}=Math;function bo(n){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.pick=i=>i[zl(t()*i.length)],t.deal=(i,s)=>{let r=i.slice(),o=[];for(;o.length<s&&r.length;)o.push(r.splice(zl(t()*r.length),1)[0]);return o},t}var Ki=n=>xn.findIndex(e=>e.id===n);function kg(n){return[...bo(n).deal(Zi.map(e=>e.id).filter(e=>e!=="yariv"),8),"yariv",fa.id].map(Ki)}var Ug=n=>Array.isArray(n)&&n.length===10&&n[8]===Ki("yariv")&&n[9]===Ki(fa.id)&&new Set(n).size===10&&n.every(e=>xn[e]),w2={gal:[1,1,1],elad:[1.16,1,.95],michael:[1.12,.97,1.06],sean:[1.06,1.06,.9],daniel:[1,1.04,.92],yehuda:[1.16,.95,1.07],tal:[1.02,.98,1],yaron:[1.3,.74,1.38],yariv:[1,1.03,.92],amir:[.9,.97,1.02]};function Og(n,e,t){let i=Ur({difficulty:e}),s=Ng(1,n/7),[r,o,a]=w2[t]||[1,1,1];return i.foeHP*=(1.18+.04*s)*r,i.foeTime*=(.88-.1*s)*o,i.shotSpeed*=1.08+.07*s,i.hurt*=(1.12+.16*s)*a,e==="oncall"&&(i.hurt*=.88),e!=="casual"&&(i.lead=Df(i.lead,.72+.13*s),i.combo=n>2),i}var Or=[{foes:["daniel","daniel"],name:"Creative differences",line:"Both members of the band showed up."},{foes:["gal","gal"],name:"Reporting line",line:"Gal reports to Gal. Gal is on reserve duty."},{foes:["elad","yaron"],name:"Return policy",line:"Everything they throw can be sent back."},{foes:["michael","yehuda"],name:"Surf, turf & paperwork",line:"One brought the steak. One wants to see its ID."},{foes:["yariv","sean"],name:"Agentic meeting",line:"614 slides. All of them generated."},{foes:["tal","elad"],name:"Flight risk",line:"Seat 1A versus the edge of the map."},{foes:["yaron","michael"],name:"Contact sports",line:"Don\u2019t call either of them a hobby."},{foes:["gal","yariv","sean"],name:"Steering committee",line:"Three bosses. Zero decisions."}];function Nf(n,e){let t=zl((e-1)/9),i=bo(n+t*977).deal(Zi.map(f=>f.id),9),s=bo(n*31+e*7919),r=i[(e-1)%9],o=[r];e===10||e>10&&e%10===0?o[0]=fa.id:e%4===0&&o.push(s.pick(Zi.map(f=>f.id).filter(f=>f!==r)));let a=e<3?[]:s.deal(T2,Ng(3,e<6?+(e%2>0):1+zl((e-6)/6))),c=Df(0,e-12);return{n:e,foes:o,rules:a,scale:(o.length>1?.38:.52)+.045*e+.004*c**2,pace:Df(.6,1.04-.018*e),hurt:.8+.03*e+.005*c**2}}var T2=["gravity","dome","espresso","hotdesk","dog","daniels","haze","atall","tokens"];function Fg(n,e,t){let i=Ur({difficulty:t,perks:e,conditions:n.rules});return i.foeHP*=n.scale,i.foeTime*=n.pace,i.hurt*=n.hurt,i}var A2=new Set(["sick","soda","steak","panini","fetch","island","trainer","coffee","plant"]),E2=new Set(["panini","soda","steak","fetch","paddle","trainer"]);function Bg(n,e,t,i=!1){return bo(n*17+e*104729).deal(Object.keys(ti).filter(s=>!(i&&E2.has(s))&&(A2.has(s)||!t.includes(s))),3)}var Gg=(n,e,t=[])=>{let i=Ur({difficulty:e,conditions:t});return i.foeHP*=[0,1,.62,.5][n.length],i.hurt*=n.length>1?.85:1,i},R2=[["strike","dog"],["hotdesk","strike"],["glass","strike"],["espresso","strike"],["tokens","panini"]];function kf(n=new Date){let e=n.getFullYear(),t=n.getMonth(),i=n.getDate(),s=zf((Date.UTC(e,t,i)-Date.UTC(2026,11,28))/864e5),r=bo(e*1e4+(t+1)*100+i),o=s%7===0?[fa.id]:s%5===0?r.pick(Or.slice(0,7)).foes.slice():[r.pick(Zi).id],a;do a=r.deal(Object.keys(Ni),2);while(R2.some(c=>c.every(f=>a.includes(f))));return{number:s,foes:o,rules:a,key:e+"-"+(t+1)+"-"+i}}function Uf(n){let e=n.result==="win",t=[["Fight",zf(n.points)]];return e&&(t.push(["Early finish",Df(0,zf((95-n.endTime)*32))]),t.push(["Health left",zf(1500*n.hp/n.maxHP)]),n.hitsTaken||t.push(["Not a scratch",2500])),{parts:t,total:t.reduce((i,[,s])=>i+s,0)}}function Of(n){return n>=14e3?5:n>=10500?4:n>=7500?3:n>=4500?2:n>=1500?1:0}var Hg=["Needs improvement","Meets some expectations","Meets expectations","Exceeds expectations","Promoted","Self-promoted"],Vg=n=>n.toLocaleString("en-US"),Wg="https://razor29.github.io/ase-game/";function Xg(n,e,t){let i=Of(t);return"ASE WARS   Daily stand-up #"+n.number+`
`+n.foes.map(qg).join(" + ")+"  \u2022  "+n.rules.map(s=>Ni[s].name).join(" + ")+`
`+"\u{1F7E9}".repeat(i)+"\u2B1B".repeat(5-i)+"  "+Vg(t)+`
`+(e.result==="win"?"KO in "+e.endTime.toFixed(1)+"s, "+e.hp+" HP left":"Knocked out after "+e.endTime.toFixed(1)+"s")+`
`+Wg+"?daily"}function ip(n,e){return"ASE WARS   You\u2019re invited: "+n.foes.map(qg).join(" + ")+(n.rules.length?"  \u2022  "+n.rules.map(t=>Ni[t].name).join(" + "):"")+(e?`
I scored `+Vg(e)+". Your calendar shows you\u2019re free.":"")+`
`+C2(n,e)}var qg=n=>n==="amir"?"A.M.I.R.":n[0].toUpperCase()+n.slice(1);function C2({foes:n,rules:e,difficulty:t},i){let s=new URLSearchParams({invite:n.join(".")});return e.length&&s.set("rules",e.join(".")),t&&t!=="full"&&s.set("pace",t),i&&s.set("beat",i),Wg+"?"+s}function Yg(n){let e=(r,o,a)=>(n.get(r)||"").split(".").filter(c=>o.includes(c)).slice(0,a),t=e("invite",xn.map(r=>r.id),3);if(!t.length)return null;let i=n.get("pace"),s=zl(Number(n.get("beat")));return{foes:t,rules:[...new Set(e("rules",Object.keys(Ni),12))],difficulty:i==="casual"||i==="oncall"?i:"full",beat:s>0&&s<1e6?s:0}}var sp=["Intern","Junior","Senior","Team lead","VP","Acting Gal"],{min:Zg,max:Dl,floor:I2}=Math,So=n=>Zg(5,I2(n.style)),rp=n=>1+So(n)*.25;function ni(n,e,t=0){if(n.result)return;let i=So(n);n.idle=0,n.promoted||(n.style=Zg(5,n.style+e*(n.p.grounded?1:1.35))),n.points+=t*rp(n),!(So(n)<=i)&&(n.rankUp=.6,So(n)===5&&!n.promoted?(n.promoted=5,n.high=Dl(n.high,5),n.audio("upgrade",.6,1.52),n.pop("SELF-PROMOTED   /   DOUBLE DAMAGE",1.2),n.promotions=(n.promotions||0)+1):n.audio("clink",.3,1+.16*So(n)))}function Jg(n){n.style=Dl(0,n.style-1.35),n.promoted=0}function Kg(n,e){if(n.rankUp=Dl(0,n.rankUp-e),n.promoted){n.promoted=Dl(0,n.promoted-e),n.promoted||(n.style=2.6);return}n.idle+=e,n.idle>1.5&&(n.style=Dl(0,n.style-e*(.2+.07*n.style)))}var P2="https://vukesdavljaonykqneum.supabase.co",L2="sb_publishable_ekxerjKE5cgZyl2MsF4HYA_XtYn0rHA",Bf={campaign:"Campaign",overtime:"Overtime",inbox:"Inbox Zero",daily:"Today"},z2=25,$g=/^(campaign|overtime|inbox|daily-\d{1,5})$/,Nl=n=>String(n??"").normalize("NFC").replace(/[^\p{L}\p{M}\p{N} ._!?-]/gu,"").replace(/\s+/g," ").trim().slice(0,14).trim(),kl=n=>String(n).replace(/[&<>"'`]/g,e=>"&#"+e.charCodeAt(0)+";");function D2(n){if(/^sb_publishable_\w+/.test(n))return!0;try{return JSON.parse(atob(n.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"))).role==="anon"}catch{return!1}}function N2(){let n=crypto.getRandomValues(new Uint8Array(24));return Array.from(n,e=>"abcdefghijklmnopqrstuvwxyz012345"[e%32]).join("")}var Ff=class{constructor({url:e=P2,key:t=L2,read:i,store:s,ask:r=(...o)=>fetch(...o)}){Object.assign(this,{url:e.replace(/\/+$/,""),key:t,read:i,store:s,ask:r})}get on(){return/^https?:/.test(this.url)&&D2(this.key)}get name(){return Nl(this.read("name",""))}set name(e){this.store("name",Nl(e))}get secret(){let e=this.read("player",null);return/^[a-z0-9]{24}$/.test(e||"")||this.store("player",e=N2()),e}async call(e,t){let i=new AbortController,s=setTimeout(()=>i.abort(),6500);try{let r=await this.ask(this.url+"/rest/v1/rpc/"+e,{method:"POST",headers:{apikey:this.key,"content-type":"application/json"},body:JSON.stringify(t),signal:i.signal,credentials:"omit",referrerPolicy:"no-referrer"});return{ok:r.ok,status:r.status,data:r.ok?await r.json():null}}finally{clearTimeout(s)}}async top(e){if(!$g.test(e))throw Error("No such board");let{ok:t,status:i,data:s}=await this.call("top_scores",{which:e,secret:this.secret});if(!t||!Array.isArray(s))throw Error("Board answered "+i);return s.map(r=>({name:Nl(r?.name),score:Math.floor(+r?.score),detail:String(r?.detail??"").slice(0,28),mine:r?.mine===!0})).filter(r=>r.name.length>1&&r.score>0&&Number.isFinite(r.score)).sort((r,o)=>o.score-r.score).slice(0,z2)}async post(e,t,i=""){if(t=Math.floor(t),!this.on||!$g.test(e)||!(t>0)||this.name.length<2)return null;let s=()=>this.read("unsent",{}),r=f=>{let h={...s()};f?h[e]=f:delete h[e],this.store("unsent",h)};s()[e]?.score>=t||r({score:t,detail:i});let o=await this.call("post_score",{which:e,secret:this.secret,nick:this.name,points:t,note:String(i).slice(0,28)});if(!o.ok&&o.status!==400)throw Error("Board answered "+o.status);r(null);let a=await this.top(e),c=a.findIndex(f=>f.mine);return{rank:c+1,best:c<0?null:a[c].score,posted:o.data===!0,list:a}}async catchUp(){if(!(!this.on||this.name.length<2))for(let[e,{score:t,detail:i}]of Object.entries(this.read("unsent",{})))try{await this.post(e,t,i)}catch{return}}};var Un=n=>Math.round(n).toLocaleString("en-US"),Ul=n=>["I","II","III","IV","V","VI","VII","VIII","IX","X"][n],ii=n=>n==="amir"?"A.M.I.R.":n[0].toUpperCase()+n.slice(1),nr=n=>n.map(ii).join(" + "),zs=(n,e="")=>'<img class="figure" src="gifs/'+n+e+'.gif" alt="'+ii(n)+'">',ln=(n,e,t="btn")=>'<button class="'+t+'" data-cmd="'+e+'">'+n+"</button>",lt=(n,e="home")=>ln(n,e,"link"),wo=n=>'<div class="kicker">'+n+"</div>",Mo=n=>'<i class="loot" style="background-position:'+n%4*100/3+"% "+Math.floor(n/4)*100/3+'%"></i>',op=n=>'<span class="chip">'+Mo(Ni[n].icon)+Ni[n].name+"</span>",jg=n=>'<span class="stars" aria-label="'+n+' of 5">'+"\u2605".repeat(n)+"<s>"+"\u2605".repeat(5-n)+"</s></span>",Qg=n=>"--arena:url(assets/level-"+n+".webp);--color:"+xn.find(e=>e.id===n).color,Gf=n=>'<div class="poster n'+n.length+'" style="'+Qg(n[0])+'">'+n.map(e=>zs(e)).join("")+"</div>",ap=(n,e)=>'<div class="hline"><h2>'+n+"</h2>"+e+"</div>",k2=[{id:"campaign",art:5,name:"Campaign",line:"Nine episodes. Nine coworkers. One way out."},{id:"overtime",art:0,name:"Overtime",line:"Endless shifts on one health bar. Pick a perk after each."},{id:"pairs",art:1,name:"Double-booked",line:"Two or three bosses in the same room at the same time."},{id:"inbox",art:2,name:"Inbox Zero",line:"No bosses. Just mail, from every direction, forever."},{id:"daily",art:3,name:"Daily stand-up",line:"One fight a day. The whole team gets the same one."},{id:"custom",art:4,name:"Custom invite",line:"Build an unfair fight and send it to a colleague."}];function e1(n,e){return'<section class="pick modes">'+ap("Game <span>modes</span>",'<div class="ends">'+e+lt("\u2039 Menu")+"</div>")+'<div class="grid">'+k2.map((t,i)=>'<button class="tile mode" data-cmd="mode-'+t.id+'" style="--at:'+t.art%2*100+"% "+Math.floor(t.art/2)*50+'%"><small>'+(i+1)+"</small>"+(n[t.id]?"<strong>"+n[t.id]+"</strong>":"")+"<div><h3>"+t.name+"</h3><p>"+t.line+"</p></div></button>").join("")+"</div></section>"}function t1(n,e){return'<section class="pick pairs">'+ap("Double-<span>booked</span>",'<div class="ends">'+e+lt("\u2039 Modes","modes")+"</div>")+'<div class="grid">'+Or.map((t,i)=>'<button class="tile duel n'+t.foes.length+'" data-cmd="pair-'+i+'" style="'+Qg(t.foes[0])+'"><small>'+(i+1)+"</small>"+(n[i]?"<strong>"+jg(Of(n[i]))+"</strong>":"")+'<span class="cast">'+t.foes.map(s=>zs(s)).join("")+"</span><div><h3>"+t.name+"</h3><p>"+t.line+"</p></div></button>").join("")+"</div></section>"}function n1({foes:n,art:e,over:t,name:i,sub:s="",tip:r,rules:o=[],extra:a="",buttons:c,guide:f}){return'<section class="brief"><div class="reelwrap">'+(e===void 0?Gf(n):'<div class="poster art" style="--at:'+e%2*100+"% "+Math.floor(e/2)*50+'%"></div>')+'</div><div class="info">'+wo(t)+'<h2 class="long">'+i+"</h2>"+(s?"<h3>"+s+"</h3>":"")+'<p class="tip">'+r+"</p>"+(o.length?'<ul class="terms">'+o.map(h=>"<li>"+Mo(Ni[h].icon)+"<b>"+Ni[h].name+"</b> "+Ni[h].blurb+"</li>").join("")+"</ul>":"")+a+'<div class="row">'+c+'</div></div><div class="instructions">'+f+"</div></section>"}function i1(n,e,t){let i=s=>' aria-pressed="'+!!s+'"';return'<section class="pick build">'+ap("Custom <span>invite</span>",lt("\u2039 Modes","modes"))+'<h4>Required attendees <em>up to three</em></h4><div class="faces">'+xn.map(s=>{let r=s.id==="amir"&&!e;return'<button class="face" data-cmd="face-'+s.id+'"'+i(n.foes.includes(s.id))+(r?" disabled":"")+' style="--color:'+s.color+'">'+zs(s.id)+"<b>"+(r?"???":ii(s.id))+"</b></button>"}).join("")+'</div><h4>Agenda <em>as unfair as you like</em></h4><div class="toggles">'+Object.entries(Ni).map(([s,r])=>'<button class="toggle" data-cmd="rule-'+s+'" title="'+r.blurb+'"'+i(n.rules.includes(s))+">"+Mo(r.icon)+r.name+"</button>").join("")+'</div><h4>Pace</h4><div class="toggles">'+Object.entries(Ji).map(([s,r])=>'<button class="toggle" data-cmd="tempo-'+s+'"'+i(n.difficulty===s)+">"+r.name+"</button>").join("")+'</div><p class="tip">'+t+'</p><div class="row">'+ln("Start meeting","play")+lt("Copy invite link","copyinvite")+"</div></section>"}function s1(n,{over:e,name:t,owned:i,next:s}){return'<section class="pick perks">'+wo(e)+"<h2>"+t+'</h2><div class="grid">'+n.map((r,o)=>'<button class="tile perk" data-cmd="perk-'+r+'"><small>'+(o+1)+"</small>"+Mo(ti[r].icon)+"<h3>"+ti[r].name+"</h3><p>"+ti[r].blurb+"</p></button>").join("")+'</div><div class="foot"><span class="owned">'+(i.length?i.map(r=>'<span title="'+ti[r].name+'">'+Mo(ti[r].icon)+"</span>").join(""):"No perks yet")+"</span><span>"+s+"</span></div></section>"}function lp({foes:n,art:e,won:t,over:i,title:s,quip:r,parts:o,total:a,record:c,beat:f,buttons:h,scale:u}){let d=u??Of(a);return'<section class="result card"><div>'+(e===void 0?Gf(n):'<div class="poster art" style="--at:'+e%2*100+"% "+Math.floor(e/2)*50+'%"></div>')+"</div><div>"+wo(i)+'<h2 class="long">'+s+'</h2><p class="quip">'+r+"</p><dl>"+o.map(([m,l],x)=>'<div style="--i:'+x+'"><dt>'+m+"</dt><dd>"+(typeof l=="number"?Un(l):l)+"</dd></div>").join("")+'</dl><div class="total">'+jg(d)+"<b>"+Un(a)+"</b><em>"+Hg[d]+"</em></div>"+(f?'<p class="fine">'+(a>f?"You beat the invite by "+Un(a-f)+". Send it back.":Un(f-a)+" short of the score in the invite.")+"</p>":c?'<p class="fine">New personal best</p>':"")+'<div class="row">'+h+"</div></div></section>"}function r1({tab:n,list:e,name:t,note:i}){return'<section class="ladder"><div class="hline"><h2>High <span>scores</span></h2><p class="fine">'+(t?"You are <b>"+kl(t)+"</b>":"Finish a run to put your name here")+'</p></div><div class="tabs">'+Object.entries(Bf).map(([s,r])=>'<button data-cmd="scores-'+s+'"'+(s===n?' class="on" aria-current="true"':"")+">"+r+"</button>").join("")+"</div>"+(e?.length?"<ol>"+e.map((s,r)=>"<li"+(s.mine?' class="me"':"")+' style="--i:'+r+'"><i>'+(r+1)+"</i><b><bdi>"+kl(s.name)+"</bdi></b><small>"+kl(s.detail)+"</small><em>"+Un(s.score)+"</em></li>").join("")+"</ol>":'<p class="empty">'+i+"</p>")+'<div class="row">'+(t?lt("Change name","rename"):"")+lt("Modes","modes")+lt("Menu")+"</div></section>"}var cp=(n="",e="Put it on the shared board as")=>'<form class="signup"><label>'+e+'<input name="n" maxlength="14" autocomplete="nickname" spellcheck="false" placeholder="Nickname" value="'+kl(n)+'"></label><button class="btn">Post it</button><small>Anyone with the link to the game can see it.</small></form>',o1='<div class="sky"><canvas width="1600" height="900"></canvas></div><p class="once">A long time ago, in a calendar far, far away\u2026</p><div class="logo"><i>ASE<b>WARS</b></i><i>ASE<b>WARS</b></i><span>ASE<b>WARS</b></span></div><div class="tilt"><div class="scroll"><h3>Episode I</h3><h2>The Acting Manager</h2><p>It is a time of recurring meetings. The rightful manager has stepped out for coffee, and GAL has seized the throne room, promoted himself, and approved the promotion.</p><p>Across the open space, order collapses. One coworker has flattened the EARTH. Another has declared war on BREAD. A third has spent fifty thousand dollars looking for an egg.</p><p>Now a lone employee, armed with a borrowed stapler and a very hot sandwich, must fight through nine desks to reach CONFERENCE ROOM 09 and end the five-minute sync that has kept the galaxy waiting\u2026</p></div></div><button class="btn skip" data-cmd="skip">Skip intro</button>',a4=Zi.length;var ha={jesse:["Pet Jesse","I reviewed all 614 pages.","You missed one thing. Second dinner.",-1,"PERFORMANCE REVIEW","GOOD HUMAN"],gal:["Approve early leave","Yariv went for coffee. I\u2019m in charge.","I\u2019m off to miluim. I\u2019ve appointed myself as my replacement.",3,"MINISTRY OF GAL","EARLY LEAVE"],yariv:["Join quick sync","Relax. Five minutes, tops.","Per slide.",-1,"THE QUICK SYNC","REPLY ALL"],elad:["Draw a curve","If Earth spins, why is the marker still here?","I need to speak to whoever made this whiteboard.",3,"THE HORIZON INCIDENT","MAP FLATTENED"],sean:["Run one more prompt","It said the egg would be free range.","It meant the price range.",0,"THE GOLDEN INVOICE","TOKENS REFUNDED"],yehuda:["Scan cow passport","There\u2019s a gap in her CV.","Three months in a field. Which field?",6,"PASSPORT CONTROL","STEAK CLEARED"],michael:["Ring the bell","Phuket. Round one. Me versus one carb.","The bread came out swinging.",5,"CRUMB FIGHT","KETO KO"],tal:["Downgrade Tal","My luggage flies business.","It knows what it did.",4,"BOARDING DENIED","UPGRADE FEE"],yaron:["Call it ping-pong","I\u2019m here for serious table tennis training.","We\u2019re going to settle this at Lux.",8,"DISCIPLINARY HEARING","MATCH POINT"],daniel:["Soundcheck","They asked me to bring the band.","And if we\u2019re going to jam, we\u2019ll need toast.",1,"SIX STRINGS \u2022 SIX SLOTS","ENCORE"]};function a1(n){let e=n.clock%4.5;return n.h==="daniel"?n.activated<0?[0,1,2,3,0,1,2,3,1,2,3][Math.floor(e*4)]:[5,4,6,4,5,6,7,7,4,5,6,7,7,7,7,7][Math.floor(n.age*5)]:n.h==="elad"?n.activated>=0?5:e<.33?0:e<.88?1:e<1.29?2:e<1.62?3:e<1.89?2:e<2.45?3:e<2.9?4:5:n.h==="gal"?n.activated>=0?[1,2,3,3,4,5][Math.min(5,Math.floor(n.age*9))]:[0,0,1,1,2,3,3,4,5,5,5][Math.floor(e/4.5*11)]:Math.floor(n.clock*(n.h==="michael"?7:3.1))%6}function l1(n,e,t){let{h:i,clock:s,age:r}=e,o=e.activated>=0,a=s%4.5,c="#42ffd1",f="#08142a",h="#fb3852",u="#ffd144",d="#fff4d6",m=(_,A=0,M=0,y=960,b=416)=>{n.fillStyle=_,n.fillRect(A,M,y,b)},l=(_,A,M,y,b=d,N=608,P="Display")=>{n.fillStyle=b,n.font=y+"px "+P,n.textAlign="center",n.fillText(_,A,M,N)},x=(_,A,M,y,b=0)=>{n.save(),n.translate(A,M),n.rotate(b),n.drawImage(t,_%3*320,Math.floor(_/3)*320,320,320,-y/2,-y/2,y,y),n.restore()},p=(_,A,M,y=1)=>{n.lineJoin="round",n.lineCap="round",n.beginPath(),n.strokeStyle=_,n.lineWidth=A,n.moveTo(...M[0]);let b=Math.min(M.length-1,Math.max(0,y*(M.length-1)));for(let N=1;N<=Math.ceil(b);N++){let[P,I]=M[N-1],[C,w]=M[N],E=Math.min(1,b-N+1);n.lineTo(P+E*(C-P),I+E*(w-I))}n.stroke()},g=(_,A,M,y=313,b=h)=>{n.save(),n.translate(A,M),n.rotate(-.145),m(d,-y/2,-37,y,74),n.strokeStyle=b,n.lineWidth=7,n.strokeRect(-y/2,-37,y,74),l(_,0,21,56,b,y-22,"Impactful"),n.restore()};m(f);for(let _=0;_<960;_+=36)m("#112445",_,0,2,416);for(let _=0;_<416;_+=36)m("#112445",0,_,960,2);let v=a<2.4?ha[i][1]:ha[i][2];if(i==="elad"){m("#f4f2df");for(let y=0;y<960;y+=32)m("#c5d7d6",y,0,1,416);for(let y=0;y<416;y+=32)m("#c5d7d6",0,y,960,1);let _="#183991",A="#c32033",M=o?4:a;l("EARTH   /   SIDE VIEW",580,69,51,_,596),p(_,6,[[342,79],[805,76]],M*1.7),p(A,10,[[303,210],[454,209],[680,213],[890,211]],(M-.54)*1.6),p(A,5,[[890,211],[841,232],[610,241],[380,232],[303,210]],(M-1.12)*2.8),p(_,5,[[346,206],[380,151],[416,205],[443,169],[482,206]],(M-1.45)*2),p(_,6,[[713,207],[713,152],[774,152],[774,210],[774,182],[826,182],[826,210]],(M-1.75)*3),M>1.98&&l("TLV",759,143,35,_),M>2.3&&p(_,5,[[530,300],[658,302],[858,248],[828,246],[858,248],[838,274]],(M-2.3)*2),M>2.75&&l("WHERE\u2019S THE CURVE?",577,360,56,A,659),o&&(p("#019b71",12,Array.from({length:42},(y,b)=>[292+b*15,225-117*Math.sin(b*Math.PI/41)]),r*2.5),r>.44&&g("BAD MARKER",604,274,368)),m("#466077",0,398,960,18),m("#de273f",500,383,92,15),m(_,602,383,61,15);return}m("#051022",0,0,960,73),l(i.toUpperCase()+"   /   "+ha[i][4],562,55,47,c,726,"Impactful");let S=620;if(i==="jesse"){l("DINNER   /   18:00",614,151,55,u),l(o?"GOOD HUMAN":"UNDER REVIEW",614,231,73,d,573,"Impactful");for(let _=0;_<5;_++){let A=o||s>1+_*.27,M=410+_*100,y=290+Math.sin(6*s+_)*5;n.fillStyle=A?u:"#3b4764";for(let b=0;b<4;b++)n.beginPath(),n.ellipse(M-21+b*14,y-12-10*Math.sin(b*Math.PI/3),5.5,8,(b-1.5)*.33,0,7),n.fill();n.beginPath(),n.ellipse(M,y+6,18,13,0,0,7),n.fill()}v=o?"Promotion approved. Bring snacks.":"Supervisor   /   Jesse from Canine Resources"}else if(i==="gal")m(d,305,92,600,244),l("YARIV   /   COFFEE BREAK",606,145,43,f),l("ACTING TEAM LEAD",607,192,37,f),l("GAL",610,289,102,"#6942ae",300,"Impactful"),(a>2.05||o)&&g(o?"LEAVE DENIED":"APPROVED BY GAL",626,249,o?428:505),(o||a>2.8)&&x(3,833,158+12*Math.sin(7*s),129,.18),v=o?"Gal rejected your appeal to Gal.":"First order of business. Promote Gal.",r>1.29&&(m("#202c22",305,92,600,244),l("WEEK 2    /    MILUIM",605,144,42,u),l("ACTING TEAM LEAD",607,194,36,d),g("ALSO GAL",605,258,417,"#174c38"),v="New reporting line. Same guy.");else if(i==="sean")x(0,776,209+Math.sin(s*8)*20,234+15*Math.sin(19*s)),l("COST PER EGG",453,149,46,u,330),l("$"+(o?"0":Math.floor(5e4+1729*s).toLocaleString("en-US")),455,254,84,d,332,"Impactful"),o&&g("FREE TRIAL",542,270),v=o?"The chicken is now a paid contractor.":"Prompt 1 of 50,000   /   Boil an egg.";else if(i==="yariv"){let _=o?300+Math.floor(r*60):Math.min(299,Math.floor(a*120)),A=String(Math.floor(_/60)).padStart(2,"0")+":"+String(_%60).padStart(2,"0");m("#142f4a",339,93,580,224),m(o?h:c,339,93,580,6),l(o?"OVERTIME":"ELAPSED",485,151,36,o?"#ff8291":c,229),l(A,485,243,84,d,233,"Impactful"),m("#476687",629,126,3,141),l("SLIDE",778,151,36,c),l(o?"1 / 614":"1 / ?",778,243,81,d,230,"Impactful"),m("#06162a",370,279,515,13),m(o?h:u,370,279,515*Math.min(1,_/300),13),o&&r>1.03&&g("51 HRS 10 MIN",486,207,296),v=o?"We\u2019re still on the title slide.":"Agenda item 1   /   Agree on the agenda."}else if(i==="yehuda")x(6,476,206,231,.08*Math.sin(s*4)),l("COW  0007",760,149,56,u,304),l("COUNTRY OF ORIGIN",760,206,38,d,306),l("\u201CMOO\u201D",760,287,70,c,300,"Impactful"),m("#56ffbb",347,105+188*Math.abs(Math.sin(s*2)),256,6),o&&g("PLATE DENIED",667,251,398),v=o?"Steak cleared. Plate held for questioning.":"I asked for the original. This is a photocow.";else if(i==="michael"){let _=Math.max(0,Math.sin(s*3.24))**4;(!o||r<.7)&&x(5,o?535+r*665:538+_*95,210-35*_-(o?175*Math.sin(r*5):0),211,o?r*13:_*.45),l(o?"KO!":"VS",817,220,92,u,151,"Impactful"),l("1 CARB",816,282,38,d,173),v=o?"The gluten has left the building.":"Phuket fight night   /   The weigh-in was in grams."}else if(i==="tal")x(4,484,206+8*Math.sin(s*5),220,.11*Math.sin(s*2)),l("ECONOMY",767,168,62,d,344,"Impactful"),l("Seat 38B",768,248,58,u,336),o&&g("BOUGHT AIRLINE",665,252,514),v=o?"It was cheaper than changing the ticket.":"I paid for the window. Why is there a wing?";else if(i==="yaron")x(8,481,216,223,.21*Math.sin(s*9)),l("PING-PONG",766,168,56,u,328),p(h,11,[[602,167],[930,132]],a*2),l("TABLE TENNIS",764,263,62,d,340,"Impactful"),o&&g("LUX ON YOU",650,203,367),v=o?"Menash, make that a table for three.":"One more word and you\u2019re paying for lunch.";else{for(let _=0;_<33;_++){let A=18+Math.pow(Math.sin(s*9+_*.56),4)*95;m(_%2?"#6a1843":"#84321e",329+_*19,338-A,13,A)}l("LEAD GUITAR",527,142,44,u),l("DANIEL",783,144,54,d,250,"Impactful"),l("DRUMS",527,216,44,u),l(o?"DANIEL":"???",783,218,54,d,250,"Impactful"),r>.77&&(x(1,660,266,168,.12*Math.sin(r*12)),g("SOLD OUT",778,276,271)),v=o?"The drummer would like a word with the guitarist.":"Opening for Daniel tonight\u2026 Daniel."}m(o?"#cb2946":"#24385a",0,338,960,78),l(v,S,392,43,d,646)}var Fr=["gal","elad","michael","yehuda","tal","yariv","sean","daniel","yaron","jesse"];var{max:Br,min:Fl,hypot:To,abs:Ol,sin:c1,PI:f1}=Math;function h1(n,e){let t=n.p;n.land=Br(0,n.land-e),n.padLock=Br(0,n.padLock-e),n.jumpBuffer=Br(0,n.jumpBuffer-e),n.high=Br(0,n.high-e),n.grace=t.grounded?.095:Br(0,n.grace-e);let i=n.room.pads.find(r=>To(r.x-t.x,r.z-t.z)<.89);i||(n.lastPad=null);let s=!n.padLock&&t.grounded&&t.y<.1&&i!==n.lastPad&&i;(s||n.jumpBuffer&&n.grace)&&(n.jumpBuffer=n.grace=0,t.grounded=!1,t.vy=s?12.8:n.tune.jump,n.stuck=0,n.jumps++,n.audio(s?"launch":"hop"),s&&(n.lastPad=s,n.padLock=.98,n.pop("FAST TRACK!",.45),n.burst(t,null,11,.13,3604479)))}function u1(n,e){let t=n.p,i=t.y,s=n.tune.gravity;t.y+=t.vy*e-s*.5*e*e,t.vy-=s*e,t.y>5.9&&(t.y=5.9,t.vy=Fl(0,t.vy));let r=Ke(n.room,t.x,t.z,.29,i+(t.grounded?.21:.012));t.y<=r||t.grounded&&i-r<.212?(!t.grounded&&t.vy<-3.4&&(n.land=.205,n.audio("land",Fl(.42,-t.vy*.03)),Tg(n,{x:t.x,y:r,z:t.z},Fl(1.5,-t.vy*.13))),t.y=r,t.vy=0,t.grounded=!0):t.grounded=!1;for(let o of n.room.prizes)o.wait=Br(0,o.wait-e),!o.wait&&To(t.x-o.x,t.z-o.z)<1.1&&Ol(t.y-o.y)<1.3&&(o.wait=14,n.high=6,n.ammo=n.cap,n.reload=0,n.dash=0,n.audio("upgrade",.62,1.38),n.pop("PROMOTED   /   DOUBLE DAMAGE",1.2),n.burst(o,null,15,o.y+.89,16761397))}function Hf(n,e){let{p:t,boss:i,room:s}=n,r=1/0,o;if(e)for(let c of s.prizes){let f=To(c.x-t.x,c.z-t.z),h=Ol(f-8.4)+To(c.x-i.x,c.z-i.z)*.23+Ol(c.x)*.47+(c.z>0?4:0);f>3&&h<r&&(r=h,o={x:c.x,z:c.z,y:c.y})}else for(let c=0;c<72;c++){let f=c<24?4:c<48?6.3:8.1,h=c*f1/12,u=t.x+Math.cos(h)*f,d=t.z+c1(h)*f;if(Ol(u)>s.x-.42||Ol(d)>s.z-.42||Ke(s,u,d,.53)||n.living.some(x=>x!==i&&To(x.x-u,x.z-d)<1.8))continue;let m=Qt(s,{x:u,z:d},t),l=To(u-i.x,d-i.z)+2*(f-4)+(m?.block.solid?36:0);l<r&&(r=l,o={x:u,z:d,y:0})}if(!o){e||(i.perch=!0);return}i.route=null,i.wind=0,i.rush=0,i.speed=0,i.recover=0,i.change=0,i.strike=0,i.muzzle=0,i.pulse=0,i.release=0,e&&(n.zones=[],n.shots=n.shots.filter(c=>c.owner!==i),n.queued=n.queued.filter(c=>c.owner!==i)),i.preview=null;let a=i.obscured>1.9?Fl(1.55,Br(.81,To(o.x-i.x,o.z-i.z)/4.35)):.81;i.flight={from:{x:i.x,y:i.y,z:i.z},to:o,t:0,duration:e?.95:a,retreat:e},i.leapAt=n.time,aa(n,i,1.1),n.audio("launch")}function fp(n,e){let t=n.boss,i=t.flight,{from:s,to:r}=i;i.t=Fl(1,i.t+e/i.duration);let o=i.t;for(let a of["x","y","z"])t[a]=s[a]+(r[a]-s[a])*o;t.y+=c1(o*f1)*2.72,o===1&&(t.y=r.y,t.flight=null,t.perch=i.retreat,t.move="",t.cd=.55,t.recover=.43,t.exposed=.49,t.landAt=n.time,n.audio("land",.48),aa(n,t,t.type==="amir"?2:1.3),t.type==="amir"&&(n.shake=Br(n.shake,.05)))}var hp={hello:[.15,2.606,`Hello! I have read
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
Good\u2026 bye\u2026`]},d1={tasks:["ase","noraise","quick","yesterday","everything","capacity","small","asap"],hallucinate:["sure","source"],paperJam:["jam","tray"],copy:["learned"],hit:["noted","great"],hurt:["ow","feelings"],back:["reassigned"]},p4=Object.keys(d1);function Gr(n,e,t=!1){let i=hp[e],s=n.sasson?.host||n.foes.find(r=>r.type==="amir");return!i||!s||n.cutIn&&!t||!t&&n.time<(n.mouth||0)?!1:(n.mouth=n.time+i[1]+.35,n.audio("voice-"+e,t?1:.92),n.talker=s,n.banter=i[2],n.talk=i[1]+.25,n.talkAfter=n.time+i[1]+1,n.voiced=n.time+i[1]+.25,!0)}function Ao(n,e,t=0){let i=d1[e],s=n.sayings??={};if(!i||n.time<(s[e+"At"]||0))return!1;let r=s[e]||0;return Gr(n,i[r%i.length])?(s[e]=r+1,s[e+"At"]=n.time+t,!0):!1}var{atan2:U2,sin:x1,cos:dp,min:pp,max:ua,abs:up,hypot:y1,ceil:p1,round:O2}=Math,mp=(n,e)=>U2(e.x-n.x,n.z-e.z),da=(n,e)=>y1(n.x-e.x,n.z-e.z),Pt={smoke:1.15,booms:[2,2.7,3.4],shrink:4.75,reveal:5.35,hello:6,fight:7.5},m1=.28,g1=1.7;function v1(n,e,t){let i=n.sasson;return e===i?(i.look==="sweater"?i.hp<=i.max*.5&&(i.hp=p1(i.max*.5),W2(n,i)):i.hp||X2(n,i),!0):e.type!=="amir"||i||!e.enraged||n.foes.length>1||t>=e.max||e.hp>e.max*m1?!1:(e.hp=p1(e.max*m1),F2(n,e),!0)}var Vf=n=>{n.queued=[],n.shots=[],n.hazards=[]};function F2(n,e){Vf(n),n.zones=[],Object.assign(e,{preview:null,echo:null,flight:null,perch:!1,takeOff:!1,route:null,move:"",wind:0,rush:0,recover:0,strike:0,speed:0,anim:0,hit:0,flinch:0}),e.y=Ke(n.room,e.x,e.z,0,e.y+.05);let t=O2(e.max*.2),{x:i,z:s}=b1(n),r=n.sasson={type:"sasson",small:!0,ghost:!0,enraged:!0,look:"sweater",mode:"entrance",host:e,show:{},t:0,data:{...e.data,icon:"s12",color:"#ffd24a",tip:"He is small and he throws chairs. Shoot them down, and jump when he stomps."},index:0,slot:0,zones:[],preview:null,x:i,y:Ke(n.room,i,s),z:s,grounded:!0,hp:t,max:t,side:1,stuck:0,tries:0,leap:null,detour:0,stride:0,speed:0,cycle:0,cd:.7,turn:1,anim:0,wind:0,rush:0,recover:0,flinch:0,flinchLock:0,hit:0,exposed:0,strike:0,muzzle:0,release:0,pulse:0,change:0,move:""};n.foes=[r],n.boss=r,n.talker=e,n.banter=`You leave me
no choice.`,n.talk=1.1,n.pop("RELEASE THE SECRET WEAPON!",1.7),n.audio("upgrade",.6,.5)}function _1(n,{x:e,z:t},i=.7){let s=Ke(n,e,t);return[[i,0],[-i,0],[0,i],[0,-i]].every(([r,o])=>up(Ke(n,e+r,t+o)-s)<.02)?s:NaN}function b1({room:n,p:e}){let t={x:0,z:-n.z*.6},i=-1/0;for(let s=-10;s<=10;s++)for(let r=-10;r<=10;r++){let o={x:(n.x-1.6)*s/10,z:(n.z-1.6)*r/10},a=da(e,o),c=_1(n,o);if(a<3.5||!(c<=1.7))continue;let f=!Qt(n,e,o,.3,.865+e.y,c+.3)&&!Qt(n,e,o,.3,.865+e.y,c+1),h=1.3*pp(a,10.5)-.8*ua(0,a-10.5)+6*dp(mp(e,o)-e.a)+(f?12:0)+(f&&c>.4?1:0);h>i&&(i=h,t=o)}return t}function S1(n,e){let t=n.sasson,i=t.t;t.t+=e;let s=o=>i<o&&t.t>=o;if(t.leap?H2(n,t,e):t.y=ua(Ke(n.room,t.x,t.z,0,t.y+.3),t.y-6*e),t.mode==="entrance"){Vf(n),s(Pt.smoke)&&(yt(n,t.host,22,{y:.2,wide:1.1,tall:1,rise:.8,out:1.6,size:1,color:7038080,ttl:2.2}),nn(n,t.host,2),n.audio("crash",.6,.5),n.shake=.05);for(let[o,a]of Pt.booms.entries())s(a)&&(n.audio("blam",.62+.16*o,.5-.06*o),n.shake=.05+.02*o,o===2&&n.pop("S  A  S  S  O  N",1.5));s(Pt.shrink)&&n.audio("whiff",.8,.5),s(Pt.reveal)&&n.audio("hop",.6,1.9),s(Pt.booms[2]+.5)&&Gr(n,"who",!0),s(Pt.hello)&&(n.talker=t,n.banter=`Hi. Sorry.
Parking was terrible.`,n.talk=1.6),s(Pt.fight)&&(n.began+=Pt.fight,t.mode="fight",t.ghost=!1,n.pop("SASSON   \u2022   SECRET WEAPON",1.2),n.audio("royal",.6,1.3));return}if(t.mode==="strip"){s(g1*.5)&&(t.look="gold",n.audio("royal",.9,1.05),n.audio("blam",.5,1.2),n.shake=.06,n.fx.push({x:t.x,y:t.y+.9,z:t.z,vx:.5,vz:0,vy:5.4,sweater:!0,size:1.25,life:1.9,ttl:1.9}),n.fx.push({shock:!0,x:t.x,z:t.z,y:t.y,life:.365,ttl:.365}),n.burst(t,null,20,t.y+.7,16766023),Wn(n,{x:t.x,y:t.y,z:t.z-.1},{y:.6,size:1.8,ring:!1,hot:16766023}),ei(n,t,40,{y:.8,colors:[16766023,16773296,1841700],up:5,out:3}),n.pop("THE SWEATER IS OFF!",1.3)),s(g1)&&(t.mode="fight",t.ghost=!1,t.cd=.5,n.talker=t,n.banter=`I dressed
for the occasion.`,n.talk=1.3);return}if(t.leap)return;if(t.wind>0){t.wind=ua(0,t.wind-e),t.wind||V2(n,t);return}if(t.speed=0,t.recover>0)return;t.cd-=e;let r=Qt(n.room,t,n.p,0,t.y+.6,.6+n.p.y);if(t.cd<=0&&(!r||t.cd<-1.6)){t.move=t.look==="gold"&&t.cycle++%2===0?"stomp":"chairs",t.label=t.move==="stomp"?"Tiny stomp":"Office chairs",t.wind=t.delay=(t.move==="stomp"?.82:.92)*n.tune.foeTime,n.audio(t.move==="stomp"?"hop":"clink",.4,1.5);return}B2(n,t,e)}function B2(n,e,t){let i=e.look==="gold"?3:2.05,s=da(e,n.p);e.detour=ua(0,e.detour-t);let r=ua(.12,pp(2.5,2.5-(s-3.2)*.72)),o=mp(e,n.p)+e.side*(e.detour?1.7:r),a=e.x,c=e.z;_o({room:n.room,rush:0},e,x1(o)*i*t,-dp(o)*i*t);let f=y1(e.x-a,e.z-c);e.speed=f/t,e.stride+=f*2.1,e.from??={x:a,z:c},e.stuck+=t,e.stuck>.45&&(da(e,e.from)<i*.45*.45?(e.side*=-1,e.detour=.95,++e.tries>1&&G2(n,e)):e.tries=0,e.stuck=0,e.from={x:e.x,z:e.z})}function G2(n,e){let{room:t,p:i}=n,s,r=1/0;for(let o=0;o<32;o++){let a=o*.3927,c=o<16?4.7:6.2,f={x:i.x+x1(a)*c,z:i.z-dp(a)*c},h=da(e,f);if(h<1.6||h>=r||up(f.x)>t.x-.8||up(f.z)>t.z-.8)continue;let u=_1(t,f,.45);!(u<=2.4)||Qt(t,f,i,.2,u+.6,i.y+.6)||(r=h,s={...f,y:u})}e.tries=0,s&&(e.leap={from:{x:e.x,y:e.y,z:e.z},to:s,t:0,time:.55+.05*r},n.audio("hop",.5,1.7))}function H2(n,e,t){let{from:i,to:s}=e.leap,r=e.leap.t=pp(1,e.leap.t+t/e.leap.time);e.x=i.x+(s.x-i.x)*r,e.z=i.z+(s.z-i.z)*r,e.y=i.y+(s.y-i.y)*r+4*r*(1-r)*1.9,!(r<1)&&(e.y=s.y,e.leap=null,e.from=null,e.stuck=0,n.burst(e,null,7,e.y+.1,16769184),n.audio("land",.3,1.6))}function V2(n,e){if(e.anim=.5,e.recover=.5,e.cd=(e.look==="gold"?1:1.35)*n.tune.foeTime,e.move==="stomp"){n.shake=ua(n.shake,.05),n.ring(e,5.4),n.later(.62,()=>{e.mode==="fight"&&n.ring(e,6)});return}e.target=n.ahead(e);let t=e.look==="gold"?3:e.throws?2:1;e.throws=1;for(let i=0;i<t;i++)n.launch(e,mp(e,e.target)+(i-(t-1)/2)*.34,"s12",3.5,{hp:3,full:3,size:1,damage:12,y:.6});n.audio("toast",.6,.8)}function W2(n,e){Vf(n),Object.assign(e,{mode:"strip",t:0,leap:null,ghost:!0,wind:0,recover:0,speed:0,flinch:0}),n.audio("upgrade",.6,1.1),n.talk=0}function X2(n,e){let{host:t,x:i,z:s,y:r}=e;Vf(n),Object.assign(e,{mode:"out",leap:null,y:Ke(n.room,i,s,0,r+.1),ghost:!0,wind:0,hit:0,zones:[],outAt:n.time});let o={x:0,z:-.48};(da(o,n.p)<2.6||da(o,e)<1.4)&&Object.assign(o,b1(n)),Object.assign(t,o,{y:Ke(n.room,o.x,o.z),exposed:2.6,cd:2.2,flinch:0}),n.foes=[t],n.boss=t,Wn(n,{x:i,y:r,z:s},{y:.5,size:1.5,ring:!1,hot:16766023}),ei(n,{x:i,y:r,z:s},26,{y:.6,colors:[16766023,16773296,1841700],up:4}),nn(n,t,1.8),n.fx.push({shock:!0,x:t.x,z:t.z,y:t.y,life:.365,ttl:.365}),n.heal(20),n.audio("blam",.8,.9),n.shake=.05,n.hitstop=.05,n.talker=t,n.banter=`That was my
only weapon.`,n.talk=1.6,n.pop("SASSON IS OUT   \u2022   HE LEFT YOU A SNACK   +20 HP",1.9)}var{sin:xe,cos:Vl,PI:Yt,min:sr,max:hi,abs:wn,floor:In,exp:Ds,random:it,atan2:w4,hypot:T4}=Math,zt={in:.55,out:1.55,here:2.9,leave:4.15,end:5.2},Ns=1.45,sn=(n,e,t)=>sr(1,hi(0,(t-n)/(e-n))),Tt=(n,e,t)=>{let i=sn(n,e,t);return i*i*(3-2*i)},Hr=(n,e,t)=>1-(1-sn(n,e,t))**3,M1=(n,e,t)=>{let i=sn(n,e,t)-1;return 1+2.7*i**3+1.7*i*i},Ei=n=>4*n*(1-n),_t=(n,e,t)=>n+(e-n)*t,Ri=(n,e,t=1)=>n<e?0:t*Ds(-(n-e)*9)*xe((n-e)*46);function w1(n,e,t){let i=n.arrival,s=n.boss,r=i.t;return i.set=[],i.lights=[],i.spot=null,i.dark=0,{g:n,a:i,e:s,t:r,dt:e,x:i.x,z:i.z,at:a=>t<a&&r>=a,during:(a,c)=>r>=a&&r<c,prop(a,c,f,h,u,d,m=d,l){i.set.push({id:a,key:c,x:f,y:h,z:u,w:d,h:m,...l})},floor(a,c,f,h,u,d,m){i.set.push({id:a,flat:c,x:f,y:.02,z:h,w:u,d,...m})},rope(a,c,f,h,u){i.set.push({id:a,rope:!0,from:c,to:f,color:h,...u})},glow(a,c,f,h,u,d=.6,m){i.set.push({mote:"glint",x:a,y:c,z:f,size:h,color:u,alpha:d,add:1,...m})},fire(a,c,f,h,u,d=0,m){i.set.push({mote:"flame",x:a,y:c+u*.48,z:f,w:h,h:u,seed:d,clock:r,lit:1.08,...m})},light(a,c,f,h,u,d,m=7){i.lights.push({on:i.cast["lamp"+a]??={},x:c,y:f,z:h,color:u,power:d,reach:m})},dim(a,c=i.x,f=1,h=i.z,u=.3){i.dark=a,i.spot={x:c,y:f,z:h,r:u}},pose(a,c={}){let f=typeof a=="string"?a:"enter-"+i.id+a;f!==i.pose?.key&&!c.loop&&(i.snap=r);let h=r-(i.snap??r),u=c.loop?0:.13*Ds(-h*11)*Vl(h*25);i.pose={key:f,up:0,rot:0,...c,sx:(c.sx||1)*(1-u*.7),sy:(c.sy||1)*(1+u)},s.ghost=!1},stand(a,c){s.x=a,s.z=c},shake(a){n.shake=hi(n.shake,a)},sound:(...a)=>n.audio(...a),every:(a,c,f)=>yo(i,a,c,e,f)}}function Bl(n,e,{w:t=2.95,h:i=t,rot:s=0,tint:r,leave:o=zt.leave,x:a=0,flip:c=1}={}){let{t:f}=n,h=n.z-Ns,u=Tt(o,o+.42,f)**2,d=hi(.001,M1(0,zt.in,f)*(1-u));return n.at(.3)&&(nn(n.g,{x:n.x+a,z:h+.1},1.5),n.sound("blam",.4,1.25),n.shake(.035)),n.at(o+.12)&&(nn(n.g,{x:n.x+a,z:h+.1},1.7),n.sound("whiff",.4,.6)),d>.01&&n.prop("door",e,n.x+a,i*d/2-.02,h,t*c*(1+.22*(1-d)*(1-u)),i*d,{rot:s,tint:r,order:0,shadow:1}),d}function Gl(n,e,t,i,{high:s,wide:r,w:o=2.95,x:a=0,rot:c=0,alpha:f=1}){i>.02&&n.prop("sign","plate:"+e+":"+t,n.x+a,o*i*s,n.z-Ns+.01,o*r,o*r*.375*i,{rot:c,alpha:f,order:1})}function Wf(n,e,t=.35){e!==n.a.foot&&(n.a.foot=e,nn(n.g,{x:n.e.x,z:n.e.z+.05},t),n.sound("step",.5,.9+it()*.25))}var ir=(n,e=1.1,t=.07)=>{nn(n.g,{x:n.e.x,z:n.e.z+.06},e),n.sound("land",.6),n.shake(t)},Hl=(n,e,t,i,s,r=.3)=>n.prop("beam"+e,"cone",n.x+t+i*1.15,2.35,n.z-Ns-.12,2.3,4.7,{rot:-i*.46,tint:s,alpha:r,add:1,order:0}),T1={elad(n){let{g:e,t,x:i,z:s,at:r}=n,o=s-Ns,a=zt.out,c=t>=a,f=Tt(.6,a,t),h=[.75,1.02,1.22,1.38,1.47].reduce((x,p)=>x+Ri(t,p,1),0);r(.08)&&n.sound("flush",.5);for(let x of[.75,1.02,1.22,1.38,1.47])r(x)&&(n.sound("knock",.5+x*.3,1.1-x*.3),n.shake(.03+.03*x),yt(e,{x:i,z:o+.12},4,{y:.05,wide:.55,tall:.1,rise:.25,out:1,color:10718108,size:.35}),jt(e,{x:i,z:o+.1},4,{y:.05,wide:2,way:Yt,speed:2}));if(!c){let x=Bl(n,"door0",{rot:h*.028,tint:[1+.5*f,1-.12*f,1-.35*f]});Gl(n,"WC","#063a55",x,{high:.872,wide:.42,rot:h*.05}),f>.05&&(n.glow(i-.02,.12,o+.06,2.2*f,16747038,.85*f,{h:.55*f,layer:1}),n.glow(i-.02,1.05,o+.05,2.6,16734740,.28*f*(1+.4*xe(t*31)),{layer:1}),n.every("leak",26*f,()=>yt(e,{x:i,z:o+.1},1,{y:.08,wide:.55,rise:.5,size:.3,color:10258321}))),n.light("fire",i,.5,o+.6,16747050,12*f,6),n.dim(.42*f,i,1,o,.34);return}let u=t-a,d=Bl(n,"set0",{w:3.08,rot:Ri(t,a,.05)}),m=Ri(t,a,.5)*Ds(-u);if(Gl(n,"WC","#0a4a66",d,{high:.752,wide:.36,w:3.08,x:-.02,rot:-.27+m*.2}),r(a)&&(Wn(e,{x:i,z:o+.35},{y:1.15,size:2.9}),n.sound("boom",1),n.sound("roar",.5),n.shake(.17),Ai(e,{x:i,z:o+.5},26,{y:.4,wide:1.5,tall:1.7,rise:1.5,ttl:2.3}),ei(e,{x:i,z:o+.4},16,{y:1.2,colors:[14274536,12168907,1351821],up:3.4,out:3})),u<.5&&n.every("gush",42,()=>{let x=(it()-.5)*2.4;Xe(e,"flame",{x:i+x*.3,z:o+.35},{y:.7+it()*1.1,vx:x*1.7,vy:.5+it(),vz:2+it()*2.2,drag:2.2,size:.75,grow:1.5,rot:-x*.5,ttl:.4+it()*.25,fps:22,add:.35})}),u<.62){let x=u/.62,p=1.1+.75*Ei(x)*.8;n.prop("leaf","set1",i-2.15*x**1.4,p,o+.3+4.6*x**1.25,2.35,2.35,{rot:-u*9.5,order:4}),n.every("leaf",60,()=>yt(e,{x:i-2.15*x**1.4,z:o+.2+4.6*x**1.25},1,{y:p,wide:.2,size:.34,rise:.1,ttl:.6}))}if(r(a+.66)&&(n.sound("clang",.6),n.shake(.05)),d>.05){let x=.12*xe(t*13)+.07*xe(t*29),p=d*(1+.9*Ds(-u*5)+(t>zt.leave-.3?.5*Tt(zt.leave-.3,zt.leave,t):0));for(let[g,v]of[-.42,.05,.44].entries())n.fire(i+v,.02,o+.04+g*.01,1.3*p,(2.15+x+.35*(g%2))*p,g*2.7,{layer:-1});n.fire(i-.95,2.4*d,o+.03,.8*p,1.05*p,3,{layer:-1}),n.fire(i+1.02,2.45*d,o+.03,.7*p,.95*p,6,{layer:-1});for(let g of[-1,1])n.fire(i+g*1.12,0,o+.05,.8*p,(1.15+x)*p,g*2+4,{layer:-1});n.glow(i,1.1,o+.02,4.6+x*2,16738834,.5*d,{layer:-1}),n.every("ember",24,()=>Ai(e,{x:i,z:o+.3},1,{y:.2,wide:.9,tall:1.6,rise:1.4,ttl:2})),n.every("soot",9,()=>yt(e,{x:i,z:o},1,{y:2.5,wide:.7,rise:1.1,size:.8,color:3024952,ttl:1.7})),n.light("fire",i,1.2,o+.9,16742946,(17+5*x*8)*d,8)}n.dim(.52*d*(1-Tt(3.6,4.6,t)),i,1.1,s,.36);let l=Tt(1.8,zt.here,t);n.stand(i,_t(o-.1,s,l));for(let x=0;x<8;x++){let p=_t(o+.25,s+.25,x/7),g=sn(1.95+x*.13,2.2+x*.13,t)*(1-Tt(3.9+x*.05,4.4+x*.05,t));if(g>0)for(let v of[-1,1])n.fire(i+v*(.78+.07*xe(x*5)),0,p,.42*g,(.52+.12*xe(t*15+x*2))*g,x*1.7+v)}if(!(t<1.72)){if(t<zt.here){let x=(t-1.8)*4.6,p=In(hi(0,x))%4,g=Tt(1.9,2.7,t);Wf(n,In(x),.4),n.pose(p,{loop:!0,up:.045*wn(xe(x*Yt)),rot:.028*xe(x*Yt/2),tint:[.1+.9*g,.05+.95*g,.08+.92*g]})}else t<3.35?(n.pose(4),n.every("roll",20,()=>Ai(e,{x:i-.72,z:s+.05},1,{y:1.55,wide:.1,ttl:.7}))):t<3.78?(n.pose(5,{rot:.02*xe(t*26)}),n.every("fan",22,()=>yt(e,{x:i+.6,z:s+.1},1,{y:1.5,wide:.12,rise:.5,out:1.6,size:.35,color:12037823}))):t<4.24?(n.pose(6),n.glow(i+.62,1.62,s+.05,.7,16754483,t<4.04?.8:0),r(4.04)&&(yt(e,{x:i+.62,z:s+.1},6,{y:1.62,wide:.05,rise:.5,size:.28,color:14275298}),n.sound("puff",.5))):n.pose(7,{rot:.012*xe(t*9)});r(4.2)&&(Wn(e,{x:i,z:o+.1},{y:1.3,size:2.5}),n.sound("boom",.8,1.2),n.shake(.12),Ai(e,{x:i,z:o+.6},24,{y:.5,wide:1.9,tall:1.8,ttl:1.9}))}},gal(n){let{g:e,t,x:i,z:s,at:r,e:o}=n,a=s-1.2,c=1.28,f=Hr(0,c,t),h=hi(0,t-3.15),u=i-.35+9.4*(1-f)-7.4*h**2,d=Ri(t,c-.12,.05)+.05*(f>.86&&f<1?1:0),m=f<.995||h>0;if(r(.03)&&n.sound("engine",.5),r(.78)&&(n.sound("skid",.6),n.shake(.04)),r(3.1)&&n.sound("engine",.45,1.15),u>i-9){n.prop("ride","ride2",u,.96+(m?.035*wn(xe(t*29)):0),a,3.45,2.07,{rot:d+(h?-.05*sr(1,h*4):0),order:0,shadow:1});for(let p of[-1.32,-1.18])n.glow(u+p,.92,a+.06,.75,16773296,.75);n.light("lamps",u-2,.9,a+.8,16769696,7,6),n.glow(u-2.6,.75,a+.05,3.2,16770984,.22,{h:.9}),m&&n.every("tyres",34,()=>yt(e,{x:u+(it()<.5?-1:1.15),z:a+.15},1,{y:.12,wide:.2,rise:.35,out:.9,size:.42,color:13216898,alpha:.6,ttl:.95}))}r(c-.05)&&(nn(e,{x:u-1,z:a+.2},1.7),nn(e,{x:u+1.1,z:a+.2},1.4),n.shake(.08),n.sound("land",.7));let l=[u+.32,.98,a+.02];if(t<c+.06){n.stand(l[0],l[2]),n.pose(0,{up:l[1]+.03*wn(xe(t*29)),rot:d*2.2-.05*(1-f)});return}if(t<1.52){n.stand(l[0],l[2]);let p=sn(c+.06,1.52,t);n.pose(1,{up:l[1]-.05*Ei(p),sy:1-.07*xe(p*Yt)}),r(1.36)&&n.sound("hop");return}if(t<2.1){let p=sn(1.52,2.1,t);n.stand(_t(i-.03,i,p),_t(l[2],s,p)),n.pose(2,{up:_t(l[1],0,p)+1.05*Ei(p),rot:-.16+.3*p,sy:1+.06*(1-2*p)**2}),n.every("air",30,()=>yt(e,{x:o.x,z:o.z},1,{y:_t(l[1],0,p)+1.05*Ei(p)+.3,size:.24,rise:0,color:14205594,alpha:.4,ttl:.5}));return}n.stand(i,s),r(2.1)&&(ir(n,2,.15),n.sound("boom",.55,1.5),e.fx.push({shock:!0,small:1.6,x:i,z:s+.05,y:0,life:.365,ttl:.365}),jt(e,{x:i,z:s+.1},16,{y:.06,speed:4,up:1.4})),r(2.62)&&(n.sound("scan",.25),Xe(e,"flare",{x:i-.3,z:s+.05},{y:1.15,size:.75,spin:3,add:1,ttl:.34,color:14219519})),t<2.55?n.pose(3,{sy:1-.1*Ds(-(t-2.1)*8)}):t<zt.here?n.pose(4):t<3.42?(n.pose(5),r(2.94)&&n.sound("rack",.8,1.1)):t<3.6?n.pose(6,{rot:-.05+.16*sn(3.5,3.6,t)}):!o.change&&t<3.93&&n.pose(7);let x=sn(3.6,4.02,t);if(x>0&&t<4.7){let p=_t(i+.8,i+1.85,x),g=_t(s+.05,s-.5,x),v=.34+.75*Ei(x)+(1-x)*.62,S=Tt(4.35,4.7,t);n.prop("bag","set5",p,v*(1-S)-.1*S,g,.95*(1-.5*S),.95*(1-S)*(1-.18*Ds(-hi(0,t-4.02)*9)*(x>=1?1:0)),{rot:(1-x)*-4.6,order:0,shadow:.7}),r(4.02)&&(nn(e,{x:p,z:g+.05},1.1),n.sound("land",.55),n.shake(.045))}r(3.93)&&(o.change=1.26,n.a.pose=null),(o.change>0||t>4)&&(n.a.pose=null),r(4.7)&&ei(e,{x:i,z:s+.1},20,{y:1.1,colors:[16765503,5308415,16774870],up:2,out:2.2})},michael(n){let{g:e,t,x:i,z:s,at:r,e:o}=n,a=s-Ns,c=Bl(n,"door4",{w:3.1,rot:Ri(t,1.42,.012)+Ri(t,2.1,.02)}),f=i-.5,h=.36,u=Tt(.5,1.1,t)*(1-Tt(4.1,4.6,t));if(Hl(n,1,-1.25,.62+.3*xe(t*2.1),16766088,.34*u),Hl(n,2,1.25,-.62+.3*xe(t*1.7+1),16747866,.34*u),n.dim(.34*u,i,1.1,s,.36),c>.5){let x=t<1.42?0:t<2.1?-(t-1.42)*24:-2*Yt*2+.5*Ri(t,2.1,2.4),p=i-.09,g=3.1*c*.796,v=.24;n.prop("needle","blank",p+xe(-x)*v*.5,g+Vl(x)*v*.5,a+.03,.05,v,{rot:x,tint:[1,.12,.12],order:1})}if(t<1.12){if(t<.45)return;let x=sn(.45,1.12,t),p=In((t-.45)*15);n.stand(_t(i-4.4,f-.42,x),a+.35),Wf(n,In(p/4),.3),n.pose("run-michael"+p%8,{loop:!0,up:.03*wn(xe(p))});return}if(t<1.42){let x=sn(1.12,1.42,t);n.stand(_t(f-.42,f,x),a+.2),n.pose(0,{up:h*x+.16*Ei(x)});return}if(t<2.1){r(1.42)&&(n.sound("clang",.4,.8),n.shake(.04)),n.every("tick",18,()=>n.sound("clink",.12,1.4+it())),n.stand(f+.006*xe(t*90),a+.2),n.pose(1,{up:h,sy:1+.035*Tt(1.42,2,t),sx:1-.03*Tt(1.42,2,t)});return}if(t<2.6){r(2.1)&&(n.sound("bell",.6),ei(e,{x:f,z:a+.3},26,{y:1.9,colors:[16762176,16774084,16742970]}));for(let[x,p,g]of[[2.12,-1.5,1.5],[2.22,1.6,1.2],[2.33,-.9,2.2],[2.42,1.1,1.9],[2.52,-1.8,.9]])r(x)&&(Af(e,{x:i+p,y:g,z:s+.3}),n.sound("snapshot",.4),n.flash=1);n.stand(f,a+.2),n.pose(2,{up:h,sy:1+.02*xe(t*30)}),n.light("flash",i,1.8,s+1,15398655,14*wn(xe(t*21)),7);return}if(t<zt.here){let x=sn(2.6,zt.here,t);n.stand(_t(f,i,x),_t(a+.2,s,x)),n.pose(0,{up:h*(1-x)+.72*Ei(x),rot:-.12*Ei(x)}),r(2.62)&&n.sound("hop");return}n.stand(i,s),r(zt.here)&&ir(n,1.6,.1),t<3.28?n.pose(3):t<3.62&&n.pose(4,{rot:.03});let d=3.86,m=sn(3.02,3.7,t),l=hi(0,t-d);if(t>3.02&&l<.75){let x=wn(xe(m*Yt*3)),p=l?i+1.02+l*7.5:_t(i+3.1,i+1.02,m),g=l?.55+l*6.2-l*l*6:.42+.3*x+(t>3.7?.05*wn(xe(t*30)):0);n.prop("bread","gag5",p,g,s+.04-l*3,.92*(l?1+.5*Ds(-l*14):1),.92*(l?1-.35*Ds(-l*14):1-.1*(1-x)*(m<1?1:0)),{rot:l?-l*21:.08*xe(t*22),order:2,shadow:.7}),l&&n.every("crumbs",55,()=>Xe(e,"pixel",{x:p,z:s-l*3},{y:g,vx:(it()-.5)*2,vy:it(),g:5,size:.05+.05*it(),spin:6,flip:9,color:it()<.5?15184486:12153900,floor:.03,ttl:.9}))}for(let x of[3.25,3.47,3.7])r(x)&&(n.sound("step",.6,1.3),nn(e,{x:_t(i+3.1,i+1.02,sn(3.02,3.7,t)),z:s+.1},.4));t>=3.62&&t<4.26&&n.pose(5,{rot:t<d?-.05*sn(3.62,d,t):.05*Ds(-(t-d)*8)}),r(d)&&(e.fx.push({star:!0,crit:!0,x:i+.92,y:.95,z:s+.14,size:1.5,ttl:.2,life:.2}),Xe(e,"ring",{x:i+.92,z:s+.14},{y:.95,size:.7,grow:7,color:16771512,add:1,ttl:.24}),ei(e,{x:i+.85,z:s+.1},34,{y:.95,colors:[15184486,16768924,12153900],up:3,out:3.2}),jt(e,{x:i+.85,z:s+.1},14,{y:.95,speed:4,way:Yt/2,wide:1.6}),n.sound("blam",.9,1.1),n.sound("crash",.4,1.3),n.shake(.13),e.word({x:i+.7,z:s},"NO CARBS!",1.3)),t>=4.26&&t<4.72&&(n.pose(6,{sx:1+.03*xe(t*50)}),r(4.28)&&(jt(e,{x:i,z:s+.15},14,{y:1.02,speed:2.6}),n.sound("rack",.7,.9),n.shake(.04))),t>=4.72&&n.pose(7,{loop:!0,up:.05*wn(xe((t-4.72)*13)),rot:.03*xe((t-4.72)*13)})},sean(n){let{g:e,t,x:i,z:s,at:r,e:o}=n,a=s-1.25,c=1.45,f=Hr(0,c,t),h=hi(0,t-4.02),u=i-.45+9.6*(1-f)-8.5*h**2,d=f<.99||h>.01,m=t<c?u+2.75+.35*(1-f):h?u+2.75+.5*sr(1,h*2.4):_t(i+2.3,i+1.92,M1(c,c+.25,t)),l=d?.13*wn(xe(t*17)):0;if(r(.03)&&n.sound("hum",.5),r(.5)&&n.sound("skid",.4,1.3),r(4)&&n.sound("hum",.45),u>i-9.5){n.prop("ride","ev",u,.985+(d?.012*xe(t*37):0),a,3.75,2.25,{rot:-.02*Ri(t,c,1)+(h?.02:0),order:0,shadow:1});for(let p of[-1.72])n.glow(u+p,.93,a+.05,.95,8387839,.8);n.glow(u,.12,a+.05,4.4,3141887,.35,{h:.5}),n.light("car",u-1.4,.6,a+.9,6288639,8,6),n.rope("cable",[u+1.42,.97,a+.05],[m-.12,.82+l,a+.12],1841702,{width:.055,sag:.22}),n.prop("post","set4",m,.86+l,a+.1,1.75,1.75,{rot:d?-.16+.1*xe(t*17):Ri(t,c+.2,.14),order:0,shadow:.7}),d&&(n.every("scrape",46,()=>jt(e,{x:m-.1,z:a+.2},1,{y:.06,speed:4,up:2.6,way:Yt/2,wide:1.3,color:16769898})),n.every("rubble",16,()=>yt(e,{x:m,z:a+.15},1,{y:.1,rise:.4,size:.4,color:10129286,ttl:.9}))),(t<3.3||t>4)&&n.every("live",5,()=>kn(e,{x:m+.42,z:a+.15},{y:.85+l,size:.55}))}if(r(c+.2)&&(n.sound("clang",.6,.8),n.shake(.07),nn(e,{x:i+1.9,z:a+.2},1),Wn(e,{x:i+1.7,z:a+.2},{y:.5,size:.7,ring:!1})),t<1.62)return;let x=Tt(1.62,2.5,t);if(t<2.5){let p=(t-1.62)*4.4;n.stand(_t(i-1.75,i,x),_t(a+.3,s,x)),Wf(n,In(p),.25),n.pose(0,{loop:!0,up:.05*wn(xe(p*Yt)),rot:.035*xe(p*Yt)});return}if(n.stand(i,s),t<zt.here){n.pose(1),r(2.5)&&(n.sound("warn"),e.word({x:i+.2,z:s},"!?",1));return}if(t<3.34){r(zt.here)&&n.sound("creak",.4),n.pose(2,{rot:-.03-.05*Tt(3,3.3,t)+.012*xe(t*70)*Tt(3,3.3,t),sx:1+.03*Tt(3,3.3,t)}),t>3.1&&n.every("arcs",16,()=>kn(e,{x:i+.75,z:s+.1},{y:1.05,size:.5}));return}if(t<4.02){r(3.34)&&(n.sound("zap",.7),n.shake(.12)),r(3.64)&&(n.sound("zap",.7,1.2),n.shake(.1));let p=In(t*15)%2;n.stand(i+.05*xe(t*97),s),n.pose(p?4:3,{loop:!0,up:.16+.05*xe(t*60),sx:1.05,sy:1.05}),n.every("bolt",15,()=>kn(e,{x:i+(it()-.5)*.7,z:s-.12},{y:.6+it()*.9,size:2.5})),n.every("front",5,()=>kn(e,{x:i+(it()<.5?-.7:.7),z:s+.1},{y:.5+it(),size:.95})),n.every("sp",40,()=>jt(e,{x:i,z:s+.1},1,{y:1,speed:4,color:9303039})),n.glow(i,1,s-.05,4.6,4376831,.4+.35*p,{layer:-1}),n.light("zap",i,1.3,s+.7,8382207,p?26:8,9),n.dim(.6,i,1,s,.34),n.split=.05;return}r(4.02)&&(Wn(e,{x:i,z:s-.15},{y:1,size:1.7}),yt(e,{x:i,z:s+.1},7,{y:.5,wide:.4,tall:.8,rise:1.1,size:.4,color:3946054,ttl:.9}),n.sound("boom",.6,1.5),n.shake(.1)),t<4.46?(n.pose(5),n.every("hair",26,()=>yt(e,{x:i,z:s+.03},1,{y:1.75,wide:.18,rise:1,size:.3,color:4867154,ttl:1.1}))):t<4.78?(n.pose(6,{rot:.07*xe(t*64)}),r(4.47)&&n.sound("whiff",.4,1.5),n.every("ash",40,()=>ei(e,{x:i,z:s+.1},1,{y:1.1,colors:[3814464,5984866],up:1,out:2}))):(n.pose(7),r(4.8)&&(n.sound("ping",.5),Xe(e,"flare",{x:i+.62,z:s+.1},{y:1.42,size:.9,spin:2,add:1,ttl:.36})))},daniel(n){let{g:e,t,x:i,z:s,at:r,e:o}=n,a=s-.55,c=1.36,f=Hr(0,1.5,t),h=i+1.15+8.6*(1-f),u=Tt(1.9,2.3,t)*(1-Tt(4.4,5,t));if(r(.03)&&n.sound("bell",.5),r(.55)&&n.sound("bell",.4),r(1.05)&&n.sound("skid",.5,1.4),t<c){let x=t<1.02?In(t*14)%6:6;n.a.pose=null,o.ghost=!0,n.stand(h,a),n.prop("ride","bike"+x,h,.97,a,2,2,{rot:x===6?.05:0,order:1,shadow:.8}),n.glow(h-.85,.95,a+.05,.8,16773818,.7),n.light("lamp",h-1.4,.9,a+.4,16770984,6,5),t>1.02&&n.every("skid",44,()=>yt(e,{x:h+.55,z:a+.1},1,{y:.08,rise:.3,out:.8,size:.36,color:12432038,ttl:.8}));return}let d=t-c,m=h-6.2*d;d<1.1&&n.prop("ride","ride3",m,.58+.05*wn(xe(t*20)),a-.1,1.95,1.17,{rot:.12*xe(t*9)+d*.1,order:0,shadow:.8}),r(c+.95)&&(n.sound("crashkit",.5),n.sound("bell",.35),n.shake(.05)),r(c)&&n.sound("hop");let l=2.12;if(Hl(n,1,-1.7,.75+.35*xe(t*4),16732112,.36*u),Hl(n,2,1.7,-.75+.35*xe(t*4.4),5232895,.36*u),Hl(n,3,0,.3*xe(t*3),16756794,.3*u),n.dim(.42*u,i,1.1,s,.38),t<l){let x=sn(c,l,t);n.stand(_t(h,i+.1,x),_t(a,s-.75,x)),n.pose(x<.36?0:1,{up:.5*(1-x)+1.25*Ei(x),rot:x<.36?-.12:.03*xe(t*30)}),r(1.76)&&(Af(e,{x:o.x,y:2,z:o.z+.1}),n.sound("riff",.4,1.2));return}if(t<zt.here){let x=Hr(l,zt.here,t);r(l)&&(ir(n,1.5,.1),n.sound("skid",.5,.9)),n.stand(i,_t(s-.75,s,x)),n.pose(In(t*13)%2?3:2,{loop:!0,rot:-.1*(1-x),up:.012*xe(t*60)}),n.every("knees",60*(1-x)+4,()=>jt(e,{x:i+(it()<.5?-.25:.3),z:o.z},1,{y:.04,speed:4.5,up:1.8,way:0,wide:2.4}));return}n.stand(i,s);for(let[x,p]of[3.14,3.72].entries())if(r(p)){n.sound("riff",.8,x?1.12:.9),n.sound("boom",.6,1.4),n.shake(.13),e.fx.push({shock:!0,small:1.9,x:i,z:s+.05,y:0,life:.4,ttl:.4}),kn(e,{x:i-.15,z:s+.1},{y:.8,size:1.7,n:3}),jt(e,{x:i-.15,z:s+.1},20,{y:.8,speed:4});for(let g of[-1,1])Wn(e,{x:i+g*1.75,z:s-.5},{y:.4,size:1.1,ring:!1}),Ai(e,{x:i+g*1.75,z:s-.5},12,{y:.6,wide:.3,tall:1.6,rise:2,ttl:1.4});for(let g=0;g<6;g++)Xe(e,"note",{x:i-.1,z:s+.15},{y:.9,vx:(g-2.5)*.75,vy:1.3+it(),g:-.2,drag:.5,size:.24+.1*it(),spin:(g-2.5)*.5,color:[16754498,16732112,5232895][g%3],ttl:1.25,wave:2})}for(let x of[3.14,3.72]){let p=hi(0,1-wn((t-x-.16)/.3));if(p>0)for(let g of[-1,1])n.fire(i+g*1.75,0,s-.5,.95*p,3*p,g+3,{lit:1.2}),n.light("jet"+g,i+g*1.75,1.4,s-.1,16747050,20*p,7)}t<3.14?n.pose(4,{sy:1+.05*sn(2.9,3.14,t)}):t<3.5?n.pose(5,{sx:1.04}):t<3.72?n.pose(4):t<4.08?n.pose(5,{sx:1.04}):t<4.66?(n.pose(6,{up:.03*wn(xe(t*18))}),r(4.1)&&n.sound("riff",.5,1.5),n.every("fall",50,()=>jt(e,{x:i+(it()<.5?-1.75:1.75),z:s-.5},1,{y:2.6,speed:.7,up:1.2,ttl:.9})),n.every("shine",8,()=>Xe(e,"flare",{x:i-.1+it()*.6,z:s+.1},{y:1.85+it()*.2,size:.5,spin:2,add:1,ttl:.2}))):n.pose(7)},yehuda(n){let{g:e,t,x:i,z:s,at:r,e:o}=n,a=s-Ns,c=sn(2.42,2.72,t),f=c>=.5,h=Bl(n,f?"set2":"door3",{w:f?3.05:2.95,flip:hi(.03,wn(Vl(c*Yt))),rot:Ri(t,2.72,.02)}),u=Tt(.7,1.3,t)*(1-c),d=(f?1:0)*h;if(c<.35?Gl(n,"\u05DE\u05E0\u05D7\u05D4","#ffe2a0",h,{high:.84,wide:.3}):c>.65&&Gl(n,"\u05E2\u05DC \u05D4\u05D0\u05E9","#fff3c9",h,{high:.835,wide:.3,w:3.05}),n.glow(i+.42,1.55,a+.05,2.3,16768924,.38*u),n.light("lamp",i+.4,1.7,a+.9,16766874,8*u,6),n.dim(.3*u+.2*d,i,1.2,s,.36),n.every("motes",7*u,()=>Ai(e,{x:i,z:a+.6},1,{y:.5,wide:1.1,tall:1.4,rise:.15,color:16772802,ttl:2,size:.022})),r(2.42)&&(n.sound("creak",.6),n.shake(.05)),r(2.6)&&(n.sound("sizzle",.7),n.sound("roar",.35),nn(e,{x:i,z:a+.2},1.6),Ai(e,{x:i,z:a+.4},22,{y:.9,wide:.9,tall:.6}),n.shake(.06)),d>0){let m=1+.6*hi(0,Ri(t,3.52,1))+(t>3.5&&t<3.85?.7:0);for(let[l,x]of[-.55,-.18,.2,.55].entries())n.fire(i+x,.98*h,a+.03,.42*h*m,(.5+.13*xe(t*14+l*2))*h*m,l*2.1,{layer:-1});n.glow(i,1.15,a+.04,3,16742950,.4*h,{layer:-1}),n.light("grill",i,1.4,a+.8,16747060,(13+3*xe(t*23))*h,7),n.every("steam",12,()=>yt(e,{x:i,z:a+.1},1,{y:1.3,wide:.6,rise:1,size:.5,color:12037816,alpha:.45}))}if(!(t<.95)){if(t<1.72){let m=(t-.95)*2.7,l=Tt(.95,1.72,t);n.stand(_t(i-.42,i-.3,l),_t(a+.05,s-.62,l)),Wf(n,In(m),.22),n.pose(0,{loop:!0,up:.035*wn(xe(m*Yt)),rot:.02*xe(m*Yt),tint:[.3+.7*l,.28+.72*l,.35+.65*l]});return}if(t<2.05){n.stand(i-.3,s-.62),n.pose(1),r(1.74)&&(n.sound("knock",.5,1.5),yt(e,{x:i-.2,z:s-.55},5,{y:1.1,wide:.1,rise:.2,size:.22,color:14273972}));return}if(t<3.12)for(let m=0;m<9;m++){let l=sn(2+m*.03,2.2+m*.03,t)*(1-Tt(2.95,3.12,t)),x=m/8;n.a.set.push({mote:"cloud",life:1,ttl:.8,x:_t(i+1.05,o.x+.5,x)+.05*xe(t*7+m),y:_t(1.15,1.5,x)+.17*xe(t*6-m*1.1),z:_t(a+.3,o.z+.1,x),size:.42+.07*xe(m*3),rot:m+t,color:16767392,add:.45,alpha:l})}if(t<2.42){n.stand(i-.3,s-.62),n.pose(2,{sy:1+.03*xe(sn(2.05,2.42,t)*Yt)}),r(2.08)&&n.sound("sniff",.5);return}if(t<3.1){let m=Tt(2.42,3.1,t);n.stand(i-.3*(1-m)+.34*xe(m*Yt),_t(s-.62,s,m)),n.pose(3,{up:.34*Ei(sr(1,m*1.05))+.04*xe(t*9),rot:.05*xe(t*5)});return}if(n.stand(i,s),r(3.1)&&ir(n,1,.04),t<3.52){if(n.pose(4,{up:.05*wn(xe((t-3.1)*15))}),r(3.12)){n.sound("perfect",.5);for(let m=0;m<5;m++)Xe(e,"flare",{x:i+(m-2)*.3,z:s+.1},{y:1.55+.2*xe(m*2),size:.5,vy:.4,spin:2,color:16769356,add:1,ttl:.4+m*.05})}}else if(t<3.95)n.pose(5,{rot:.03*xe(t*11)}),r(3.52)&&(n.sound("sizzle",.6,1.2),Ai(e,{x:i+.72,z:s+.05},10,{y:1.6,wide:.15,rise:1.3})),n.every("meat",14,()=>yt(e,{x:i+.72,z:s+.05},1,{y:1.75,wide:.1,rise:.8,size:.22,color:15327186,alpha:.5}));else if(t<4.5)n.pose(6,{loop:In(t*9)%2===1,rot:.02*xe(t*22)}),n.every("spin",13,()=>n.sound("whiff",.12,1.5));else{n.pose(7);for(let m of[4.55,4.72])r(m)&&(n.sound("clink",.6,1.2),jt(e,{x:i-.72,z:s+.1},7,{y:1.35,speed:2}))}}},tal(n){let{g:e,t,x:i,z:s,at:r,e:o}=n,a=s-1.25,c=1.4,f=Hr(0,c,t),h=hi(0,t-3.55),u=f<.99||h>0,d=i-.98+9.8*(1-f)-6.4*h**2,m=i+.2;r(.03)&&n.sound("engine",.4,.7),r(3.5)&&n.sound("engine",.4,.8),d>i-9.5&&(n.prop("ride","ride0",d,1.53*.99+(u?.014*xe(t*27):0)-.02,a,5.3,3.18,{rot:.01*Ri(t,c,1),order:0,shadow:1}),n.glow(d-2.35,.86,a+.05,1.1,16773312,.85),n.glow(d-3.4,.7,a+.04,3.2,16771768,.26,{h:1}),n.light("lamps",d-2.6,.9,a+.8,16770736,7,6),n.light("cabin",d+1.2,1,a+.8,16761706,5,4));let l=Hr(1.3,1.95,t)*(1-Tt(4.3,4.8,t)),x=2.9*l;l>.01&&(n.floor("carpet","carpet",m,a+.35+x/2,1.02,x,{print:x/2.9,order:0}),t<2&&n.prop("roll","carpetroll",m,.02+.12*(1.3-l*.85),a+.35+x,1.08,.24*(1.3-l*.85),{order:1,shadow:.6}),r(1.32)&&n.sound("whoosh",.35));for(let[p,g,v]of[[1.7,-1.6,1.3],[1.82,1.7,1.7],[1.95,-1,2.1],[2.06,1.3,1],[2.2,-1.75,1.8],[3.05,1.7,1.6],[4.62,-1.6,1.5],[4.78,1.5,2]])r(p)&&(Af(e,{x:i+g,y:v,z:s+.35}),n.sound("snapshot",.35));if(!(t<1.55)){if(t<1.92){let p=Tt(1.55,1.92,t);n.stand(m,_t(a+.12,s-.7,p)),n.pose(0,{up:.16*Ei(p)+.12*(1-p)}),r(1.56)&&n.sound("bottle",.8,1);return}if(n.stand(_t(m,i,Tt(2.36,2.86,t)),_t(s-.7,s,Tt(2.36,2.86,t))),t<2.36){r(1.92)&&ir(n,.6,.02),n.pose(1),r(2.02)&&(n.sound("scan",.22),Xe(e,"flare",{x:o.x-.1,z:o.z+.1},{y:1.55,size:.8,spin:3,add:1,ttl:.3}));return}for(let[p,g]of[[2.36,9],[2.48,8],[2.6,7],[2.76,5],[2.98,3],[3.5,1]])r(p)&&tr(e,{x:m+.1,z:a+.25},g,{y:.42,tall:.75,up:2.8,out:g>1?2.3:1.2,way:Yt,wide:2.3,ttl:g>1?3.6:3});if(t<zt.here){n.pose(2,{rot:.09*xe(t*21),up:.05*wn(xe(t*17))}),r(2.38)&&n.shake(.05);return}if(t<3.24)n.pose(3),r(zt.here)&&(n.sound("clink",.6),Xe(e,"flare",{x:i-.72,z:s+.1},{y:1.02,size:.7,spin:2,add:1,ttl:.3}));else if(t<3.72)n.pose(4,{rot:.03*xe(t*60)}),r(3.25)&&(n.sound("fizz",.9),n.sound("snap",.3),n.shake(.03)),n.every("spray",120,()=>Xe(e,"pixel",{x:i-.2,z:s+.12},{y:.98,vx:(it()-.6)*1.3,vy:3.1+it()*1.4,vz:it()*.7,g:7,size:.03+.04*it(),color:it()<.6?16314336:9062954,alpha:.95,spin:5,floor:.03,ttl:.9})),n.every("foam",30,()=>Xe(e,"cloud",{x:i-.2,z:s+.1},{y:1.05,vx:(it()-.5)*.6,vy:2.2,g:2.5,size:.16,grow:.5,color:16775402,alpha:.9,ttl:.45}));else if(t<4.18){n.pose(5,{rot:.03+.03*xe(t*12)});for(let p of[3.8,3.95,4.09])r(p)&&n.sound("gulp",.4,.9+it()*.2)}else t<4.54?(n.pose(6,{sx:1+.02*xe(t*80)}),r(4.3)&&(n.sound("crush",.6),jt(e,{x:i-.2,z:s+.1},8,{y:1.62,speed:2,color:15265012}),n.shake(.03))):(n.pose(7),r(4.56)&&(ei(e,{x:i,z:s+.1},46,{y:1.9,colors:[16769690,16761402,16776168,14698554],up:3,out:2.6}),n.sound("royal",.35,1.3)))}},yaron(n){let{g:e,t,x:i,z:s,at:r,e:o}=n,a=s-Ns,c=Bl(n,"door2",{w:3.05}),f=t>.62&&(t>1.12||In(t*27)%3!==0);r(.62)&&n.sound("neon",.4),r(.86)&&n.sound("neon",.3,1.2),r(1.12)&&n.sound("neon",.4,.9),Gl(n,"LUX",f?"#ff2f6e":"#6d2036",c,{high:.74,wide:.4,w:3.05,alpha:f?1:.7}),f&&c>.4&&(n.glow(i,2.33*c,a+.05,2.5,16727942,.5*c,{h:1.1}),n.glow(i,1.1,a+.04,2.7,16761962,.34*c,{layer:-1}),n.light("neon",i,2.3,a+.9,16734872,8*c,6),n.light("hall",i,1,a+.9,16760162,8*c,6)),n.dim(.26*c*Tt(.5,1,t),i,1.2,s,.38);let h=Hr(1.72,2.7,t),u=1-sn(3.18,3.42,t),d=3.7*h;if(h>0&&u>0&&(n.floor("bill","bill",i+.42,a+.35+d/2,.62,d*u,{print:d/3.7,order:0}),n.prop("billroll","billroll",i+.42,.1*(1.4-h*.85),a+.35+d,.66,.2*(1.4-h*.85),{order:h<.95?1:2,shadow:.4,alpha:u}),r(1.74)&&n.sound("printer",.5)),!(t<.95)){if(t<1.5){let m=Tt(.95,1.5,t);n.stand(i,_t(a+.02,a+.2,m)),n.pose(0,{tint:[.35+.65*m,.3+.7*m,.3+.7*m],rot:.02*xe(t*8)});return}if(t<2.12){n.stand(i-.05,a+.22),n.pose(1,{rot:.05*xe(t*17)}),r(1.52)&&n.sound("toast",.3,1.4);return}if(t<2.62){let m=sn(2.12,2.62,t);r(2.12)&&n.sound("hop"),n.stand(_t(i-.05,i,m),_t(a+.22,s,m)),n.pose(2,{up:1.1*Ei(m),rot:.12-.25*m});return}if(n.stand(i,s),r(2.62)&&ir(n,1.4,.08),t<3.16)n.pose(3,{sy:1-.04*xe(sn(2.62,3.16,t)*Yt)});else if(t<3.66)n.pose(4,{rot:-.03}),r(3.18)&&(n.sound("whoosh",.5,1.2),n.shake(.03)),n.every("paper",46*(t<3.45?1:0),()=>Xe(e,"pixel",{x:i+.6+it()*.4,z:s+.1},{y:.6+it()*1.3,vx:.6+it()*2.4,vy:1+it()*2,vz:(it()-.3)*1.6,g:1.6,drag:1,size:.1+.09*it(),flip:7+it()*8,spin:3,color:it()<.8?16776690:16746446,floor:.03,ttl:1.8}));else if(t<4.04)n.pose(5),r(3.68)&&(n.sound("rack",.6,1.3),Xe(e,"flare",{x:i-.12,z:s+.12},{y:1,size:1.1,spin:3,add:1,ttl:.36}));else if(t<4.72){let m=(t-4.04)*3;n.pose(6,{rot:.015*xe(m*Yt*2)}),In(m)!==n.a.taps&&(n.a.taps=In(m),n.sound("ping",.4,1+.12*In(m))),n.prop("ball","ball",i+.63,1.12+.55*Ei(m%1),s+.08,.13,.13,{order:3})}else n.pose(7,{loop:!0,rot:.02*xe((t-4.72)*16),up:.02*wn(xe((t-4.72)*16))}),r(4.73)&&n.sound("step",.6)}},yariv(n){let{g:e,t,x:i,z:s,at:r,e:o}=n,a=1.5,c=t<a,f=i-1.5+(c?7.4*(1-t/a)**1.25:0),h=hi(0,t-4.1),u=f-7.5*h**1.5,d=s-.35,m=c||h>.12?"run-jesse"+In(t*(c?19:15))%8+"L":t<a+.3?"jesse4":t<3.6?In(t*5)%2?"jesse0":"jesse5":"jesse1";r(.05)&&n.sound("jesse",.6,1.1),r(.6)&&n.sound("skid",.4,1.2),r(a)&&(n.sound("skid",.6,1.5),nn(e,{x:f-.3,z:d+.1},1.3),n.shake(.05)),r(3.62)&&n.sound("jesse",.5),r(4.12)&&n.sound("jesse",.4,1.2),u>i-7&&n.prop("dog",m,u,.5+(c?.05*wn(xe(t*19)):0),d,1.35,1.35,{rot:t>a&&t<a+.25?-.12:0,order:t>a?0:1,shadow:.8});let l=(g,v,S,_=s-.24)=>n.rope("leash",[f+.18,.66,d+.03],[g,v,_],16732043,{width:.03,sag:S});if(c){let g=.2*hi(0,xe(t*11)),v=f+1.9;n.stand(v,s-.3),n.pose(In(t*7)%3===2?1:0,{loop:!0,up:.03+g,rot:.05*xe(t*13)}),l(v-.72,.98+g,.03),n.every("ski",46,()=>yt(e,{x:v-.35,z:s-.15},1,{y:.08,rise:.55,out:.5,wide:.15,size:.42,color:13350030,alpha:.62,ttl:.9})),n.every("soles",34,()=>jt(e,{x:v-.5,z:s-.15},1,{y:.04,way:Yt/2,wide:1,speed:3,up:1.7}));return}let x=sn(a,1.86,t),p=sn(1.86,2.62,t);if(x<1){let g=_t(f+1.9,i-1.25,Hr(0,1,x)),v=.35+.95*Ei(x*.85+.08);n.stand(g,_t(s-.3,s,x)),n.pose(2,{up:v,rot:-.16+.34*x,sx:1.05}),l(g-.75,v+.72,.12*(1-x)),r(a+.02)&&n.sound("whoosh",.5);return}if(r(1.86)&&(n.sound("boing",.6),n.shake(.05),e.word({x:i-1.1,z:s},"BOING",1.1),Xe(e,"flare",{x:i-1.6,z:s+.1},{y:1.1,size:.8,spin:3,add:1,ttl:.2})),p<1){let g=wn(Vl(p*Yt*1.5))*(1-p)*.95;n.stand(_t(i-1.25,i,p*(2-p)),s),r(2.12)&&(ir(n,1.4,.1),n.sound("blam",.45,.9)),r(2.42)&&ir(n,1,.06),n.pose(3,{loop:!0,up:g+.08,rot:-p*Yt*3,sx:1.02}),n.every("tumble",24*(1-p),()=>nn(e,{x:o.x,z:s+.05},.4));return}if(n.stand(i,s),r(2.62)&&(ir(n,1.2,.06),n.sound("knock",.5,.8)),t<3.36){n.pose(4,{rot:.05*xe(t*5),sy:1-.12*Ds(-(t-2.62)*8)});for(let g=0;g<4;g++){let v=t*5+g*Yt/2;n.a.set.push({mote:"flare",x:i-.05+.45*Vl(v),y:1.52+.05*xe(t*7+g),z:s+.4*xe(v),size:.34,rot:v,color:16769356,add:.6,alpha:.95})}}else if(t<3.8)n.pose(5),r(3.38)&&n.sound("creak",.25,1.3);else if(t<4.42){n.pose(6,{rot:.03*xe(t*24)});for(let g of[3.86,4.04,4.22])r(g)&&(yt(e,{x:i+.1,z:s+.12},5,{y:.55,wide:.3,rise:.25,out:1.3,size:.2,grow:.5,color:13350030,alpha:.5,ttl:.6}),n.sound("pat",.4))}else n.pose(7,{sy:1+.012*xe(t*4)})},amir(n){let{g:e,t,x:i,z:s,at:r,e:o}=n,a=s-Ns,c=sr(1,t/.34)**2,f=1.5,h=t>=f;r(.34)&&(n.sound("boom",.8,.9),n.shake(.16),nn(e,{x:i,z:a+.2},2.3),jt(e,{x:i,z:a+.3},18,{y:.05,speed:5,up:1.6}),e.fx.push({shock:!0,small:1.9,x:i,z:a+.2,y:0,life:.4,ttl:.4}));let u=Tt(.2,.7,t)*(1-Tt(2.7,4.2,t)),d=Tt(zt.leave,zt.leave+.42,t)**2,m=1-d,l=[.98,1.14,1.28,1.4].reduce((p,g)=>p+Ri(t,g),0);if(n.dim(.66*u,i,1.2,a+.4,.33),m>.01){let p=1-.1*hi(0,Ri(t,.34,1.4));n.prop("door",h?"door5":"set3",i,3.2*m*p/2-.02+6*(1-c),a,3.2*(2-p),3.2*m*p,{rot:l*.03,order:0,shadow:1})}if(r(zt.leave+.12)&&(nn(e,{x:i,z:a+.1},1.8),n.sound("whiff",.4,.6)),!h&&t>.55){for(let p=0;p<8;p++)if(t>.58+p*.1)for(let g of[-1,1])for(let v=0;v<2;v++){let S=xe(t*(17+p*3+v*7)+p*2.3+g)>-.4;n.a.set.push({mote:"pixel",x:i+g*(1.02+v*.14),y:.62+p*.24,z:a+.05,size:.07,color:p%3===2?16751165:6290687,add:.7,alpha:S?1:.25})}for(let p=0;p<8;p++)r(.58+p*.1)&&n.sound("boot",.35,1+p*.11);n.glow(i,1.1,a+.04,3.6*Tt(.7,1.6,t),5917951,.3*Tt(.7,1.6,t)),n.light("rack",i,1.4,a+.9,5232895,9*Tt(.6,1.5,t),6);for(let p of[.98,1.14,1.28,1.4])r(p)&&(n.sound("knock",.7,.7),n.sound("zap",.3),n.shake(.05+.02*p),kn(e,{x:i+(it()-.5)*1.6,z:a+.2},{y:.8+it()*1.4,size:1.5,n:2}),yt(e,{x:i,z:a+.15},6,{y:.1,wide:1.1,rise:.6,out:1.2,size:.5,color:10467032}))}if(r(f)&&(Wn(e,{x:i,z:a+.02},{y:1.3,size:2.7,hot:9303039}),n.sound("boom",1,.8),n.sound("royal",.5,.6),n.shake(.18),kn(e,{x:i,z:a+.05},{y:1.4,size:3.4,n:5}),yt(e,{x:i,z:a+.4},16,{y:.05,wide:1.5,tall:.1,rise:.25,out:2.6,size:.7,color:10335196,ttl:1.7})),!h)return;m>.1&&(n.glow(i,1.2,a+.03,4.2,10112255,.5*m,{layer:-1}),n.light("rack",i,1.4,a+1,10771711,15*m,8),n.every("cold",15,()=>yt(e,{x:i,z:a+.35},1,{y:.08,wide:1.4,rise:.2,out:1.2,size:.6,color:11124198,alpha:.5})),n.every("stray",4,()=>kn(e,{x:i+(it()<.5?-1:1)*1.25,z:a+.12},{y:.6+it()*1.8,size:.8})));let x=(p,g=16722492)=>{p&&(n.glow(o.x+.02,1.42+(n.a.pose?.up||0),o.z+.05,1.3,g,.55+.2*xe(t*19)),n.light("eyes",o.x,1.5,o.z+.7,g,9,5))};if(t<1.86){n.stand(i,a+.1),n.pose(0,{tint:[.2,.17,.36]});return}if(t<2.12){n.stand(i,a+.1);let p=In(t*31)%3>0;n.pose(p?1:0,{loop:!0,tint:p?[.7,.7,.9]:[.3,.28,.45]}),r(1.86)&&n.sound("boot",.5,.7),r(1.99)&&n.sound("boot",.5,1.4);return}if(t<2.32){if(n.stand(i,a+.1),n.pose(2),x(!0),r(2.12)){n.sound("steam",.6);for(let p of[-1,1])yt(e,{x:i+p*.42,z:a+.15},9,{y:1.75,wide:.06,rise:1.5,out:.8,size:.3,color:15002879,ttl:.9})}return}if(t<zt.here+.02){let p=(t-2.32)/.2,g=sr(2,In(p)),v=sr(1,p-g);n.stand(i+(g%2?-.05:.05)*xe(v*Yt),_t(a+.1,s,sr(1,(g+Tt(0,1,v))/3))),n.pose(g%2?4:3,{up:.2*xe(v*Yt),rot:(g%2?-1:1)*.06*xe(v*Yt)}),x(!0);for(let[S,_]of[2.52,2.72,2.92].entries())r(_-.005)&&(n.sound("boom",.55,1.3+.1*S),n.shake(.12+.02*S),nn(e,{x:i+(S%2?-.3:.3),z:o.z+.15},1.2),jt(e,{x:i+(S%2?-.3:.3),z:o.z+.15},10,{y:.05,speed:3.4,up:1.5}),e.fx.push({shock:!0,small:1.1,x:i,z:o.z+.05,y:0,life:.3,ttl:.3}));return}if(n.stand(i,s),t<3.24)n.pose(2),x(!0);else if(t<3.96){let p=sn(3.24,3.9,t),g=_t(s+.4,s+3.9,p);n.pose(5,{rot:.012*xe(t*40)}),r(3.24)&&n.sound("scan",.6,.7),n.every("read",17,()=>n.sound("boot",.12,1.6+it())),n.floor("scan","scan",i,g,4.4,.9,{color:4653047,alpha:.85*xe(sr(1,p*1.05)*Yt),add:1}),n.floor("scan2","scan",i,g-.7,3.6,.7,{color:4653047,alpha:.35*xe(p*Yt),add:1}),n.light("scan",i,.9,g,4653047,14,5),n.split=.012}else t<4.5?(n.pose(6,{rot:.03*xe(t*30)}),r(3.98)&&n.sound("printer",.6),n.every("sheets",40,()=>Xe(e,"pixel",{x:i+(it()-.5)*.6,z:s+.1},{y:1.1,vx:(it()-.5)*4,vy:2+it()*2.4,vz:it()*1.6,g:2.6,drag:.9,w:.17,h:.22,size:.2,flip:5+it()*7,spin:(it()-.5)*7,color:16251903,floor:.03,ttl:1.9}))):(n.pose(7),r(4.5)&&(n.sound("zap",.5),kn(e,{x:i,z:s-.12},{y:1.5,size:3,n:4}),Xe(e,"ring",{x:i,z:s+.1},{y:1.1,size:.8,grow:8,color:6290687,add:1,ttl:.3})),n.every("crown",10,()=>kn(e,{x:i+(it()<.5?-.5:.5),z:s+.05},{y:1.75,size:.7})),x(!0,4653047))}},A1=n=>{n.arrival.id==="amir"&&Gr(n,"hello",!0)};var{hypot:q2,min:Wl,max:E1}=Math,Y2={gal:{title:"BACK FROM MILUIM",line:`I was gone a week.
Who\u2019s in my chair?`},elad:{title:"BACK FROM THE BATHROOM",line:`Just did a
FIRE hit!`},michael:{title:"STRAIGHT FROM THE WEIGH-IN",line:`Made weight.
Zero carbs.`},sean:{title:"THE XPENG IS AT 100%",line:`I forgot to
unplug it.`},daniel:{title:"BIKED TO WORK",line:`Zero emissions.
Maximum volume.`},yehuda:{title:"BACK FROM MINCHA",line:`Mincha\u2019s done.
Now, about the cow.`},tal:{title:"THE ROLLS HAS ARRIVED",line:`Keep the engine warm
and the Coke Zero cold.`},yaron:{title:"STRAIGHT OUT OF LUX",line:`Lovely lunch.
You\u2019re paying.`},yariv:{title:"BACK FROM WALKING JESSE",line:`A five-minute walk.
It ran over.`},amir:{title:"NOW BOOTING: A.M.I.R.",line:`Hello! I have read
all of you.`}};function C1(n){let e=n.boss,t=Y2[e.type];t&&(e.ghost=!0,n.arrival={...t,id:e.type,t:0,x:e.x,z:e.z,armed:!1,named:!1,cast:{},set:[],lights:[],pose:null,dark:0,spot:null},e.type==="gal"&&Object.assign(e,{reserve:!0,week:0}))}function R1(n){let e=n.arrival,t=n.boss;Object.assign(t,{x:e.x,z:e.z,ghost:!1,speed:0,change:0}),e.id==="gal"&&Object.assign(t,{reserve:!1,week:1}),t.y=Ke(n.room,t.x,t.z,0,.1),n.arrival=null,n.began=n.time,n.talk=Wl(n.talk,.5)}function I1(n,e,t){let i=n.arrival,s=n.boss,r=i.t;if(!t)i.armed=!0;else if(i.armed&&i.t>.25){R1(n);return}i.t+=e,r<zt.here&&i.t>=zt.here&&(i.named=!0,n.talker=s,n.banter=i.line,n.talk=zt.end-zt.here,n.audio("rack",.7,1),A1(n));let o=s.x,a=s.z,c=w1(n,e,r);i.t<zt.out+.4&&(s.x=i.x,s.z=i.z-Ns),T1[i.id](c),i.split=c.split||0;let f=q2(s.x-o,s.z-a);s.speed=Wl(9,f/e),s.stride+=Wl(.2,f)*.85,s.dir=s.x<o-.001?-1:1,i.zoom=E1(0,Wl(1,(i.t-zt.out)/1.6))*E1(0,Wl(1,(zt.end-i.t)/.5)),s.change>0&&n.uniform(s,e),i.t>=zt.end&&R1(n)}var{sin:Vr,PI:gp,min:Z2,max:J2,floor:K2,abs:P1}=Math,Xl={yariv:{ends:3.1,lands:.98},tal:{ends:2.3,lands:.545},anyone:{ends:1.55,lands:.545}},$2=["My heel!","Same heel!",`Not the
Achilles!`,`It went
\u201Cpop\u201D.`];function L1(n,e,t){e.heel=(t?1.05:.72)*(e.enraged?1.3:1),e.heelLock=e.enraged?2.1:3,n.audio("snap",t?.6:.36,t?1:1.25);let i=e.cries=(e.cries||0)+1;i%2===0||n.talk||n.cutIn||n.result||n.time<n.talkAfter||(n.talker=e,n.banter=$2[(i>>1)%4],n.talk=1.1,n.talkAfter=n.time+2.4)}function z1(n){let e=n.heel;if(e<.2)return[0,0,0];let t=e*3.1%1,i=P1(Vr(t*gp));return[i>.55?3:1,.3*i,.09*Vr(e*9.7)]}function D1(n){if(n<.34)return[2,0,.03*Vr(n*70)];if(n<.8){let e=(n-.34)/.46;return[3,.86*Vr(gp*e),-.3*e]}if(n<.98){let e=(n-.8)/.18;return[4,.1*(1-e),.1-.35*e]}if(n<1.4){let e=(n-.98)/.42;return[5,.16*J2(0,Vr(gp*Z2(1,e*1.6))),0]}return n<2.5?K2((n-1.4)/.28)%2?[5,0,.05*Vr(n*21)]:[6,.03*P1(Vr(n*21)),0]:[7,0,.035*Vr(n*5)]}var{max:Xf,min:k1,hypot:j2,sin:Q2,cos:eb,round:tb}=Math,N1=2.3,nb=.37,U1=n=>n.burnt>0?1:k1(1,n.load||0);function O1(n,e,t,i){n.director||e.small||e.burnt>0||e.hp<=0||n.result||(e.load=(e.load||0)+k1(t,e.max*.09)/(e.max*nb*(1+.5*(e.breaks||0)))*(i?1.25:1),e.calm=1.6,e.load>=1&&!e.flight&&!e.takeOff&&!n.cutIn&&!e.change&&!n.sasson?.mode.match(/entrance|strip/)&&ib(n,e))}function ib(n,e){Object.assign(e,{load:0,burnt:N1,breaks:(e.breaks||0)+1,exposed:N1,recover:0,wind:0,rush:0,strike:0,anim:0,release:0,muzzle:0,pulse:0,speed:0,flinch:0,heel:0,preview:null,echo:null,route:null,move:"",double:!1,zones:[]}),e.y=Ke(n.room,e.x,e.z,0,e.y+.1),n.queued=n.queued.filter(t=>t.owner!==e),n.shots=n.shots.filter(t=>t.owner!==e||t.back||t.disc),n.fx.push({shock:!0,x:e.x,z:e.z,y:e.y,life:.365,ttl:.365}),Sg(n,e),n.pop("BURNOUT!   \u2022   DASH INTO THEM",1.5),n.audio("upgrade",.7,.6),n.audio("blam",.6,.7),n.hitstop=.07,n.shake=Xf(n.shake,.06),n.dash=0,n.talk=0}function F1(n,e,t){return e.burnt>0?(e.burnt=Xf(0,e.burnt-t),e.burnt||(e.cd=.45,e.exposed=0,n.burst(e,null,10,e.y+.3,16769200),n.audio("hop",.3,.8)),!0):!1}function B1(n,e){n.calm>0?n.calm-=e:n.load>0&&(n.load=Xf(0,n.load-.13*e))}function G1(n){let{p:e}=n;if(!n.rush)return!1;for(let t of n.living){if(!(t.burnt>0)||j2(t.x-e.x,t.z-e.z)>2.15||Math.abs(t.y-e.y)>1.4)continue;let i=Math.atan2(t.x-e.x,e.z-t.z),s=tb(70*n.tune.power);return Object.assign(t,{burnt:0,exposed:0,cd:.9,recover:.7}),n.rush=0,n.protection=Xf(n.protection,.7),n.reviews=(n.reviews||0)+1,n.knockX=-Q2(i)*6,n.knockZ=eb(i)*6,n.fx.push({shock:!0,x:t.x,z:t.z,y:t.y,life:.365,ttl:.365}),n.burst(t,t.data.icon,12,t.y+1.2),n.audio("royal",.95,1.1),n.audio("blam",.9,.8),n.hitstop=.1,n.shake=.09,n.pop("PERFORMANCE REVIEW!   \u2212"+s,1.2),n.power(3),n.hurt(s,!0,t),!0}return!1}var{sin:xp,cos:yp,tan:sb,abs:vp,min:rb,hypot:H1}=Math,V1=[[0,0],[-.115,.014],[.115,-.013],[-.057,-.071],[.057,.071],[0,-.086]];function W1(n,e,t){let{room:i,p:s,gun:r}=n,o=r===1,a=new Map,c=new Map,f=new Map,h=n.tune.size,u=Jd(n),d;for(let[m,l]of o?V1:[V1[0]]){let x=s.a+m,p=sb(s.pitch+l),g=xp(x),v=-yp(x),S=If(u,s,g,v,48,0,p),_=S?S.range:1/0,A=null,M=null;if(e)_=H1(e.x-s.x,e.z-s.z);else{for(let y of n.living){let b=y.x-s.x,N=y.z-s.z,P=b*yp(x)+N*xp(x),I=b*g+N*v,C=s.y-y.y+I*p;I>.02&&I<_&&vp(P)<.49*(y.small?.82:h)+I*.012&&C<(y.small?.24:.81+1.75*(h-1))&&C>-.85&&(A=y,_=I,A.aimed=C>(y.small?-.22:.28+1.4*(h-1)))}for(let y of n.shots){if(!(y.hp>0)||y.back||y.gone||y.age<.05)continue;let b=y.x-s.x,N=y.z-s.z,P=b*g+N*v;if(P<.1||P>=_)continue;let I=b*yp(x)+N*xp(x),C=s.y+.865+P*p-y.y;H1(I,C)<.14+(y.size||.5)*.46+P*.008&&(M=y,A=null,_=P)}}if(M)f.set(M,1+(f.get(M)||0));else if(A){let y=c.get(A)||{landed:0,high:0};y.landed++,A.aimed&&y.high++,c.set(A,y)}else if(!e)if(S)a.set(S.block,1+(a.get(S.block)||0));else{let y=(i.x+.36-s.x*Math.sign(g))/(vp(g)||1e-4),b=(i.z+.36-s.z*Math.sign(v))/(vp(v)||1e-4);_=rb(y,b,p>0?(7.35-s.y)/p:p<0?(-.84-s.y)/p:48),d={x:s.x+g*_,z:s.z+v*_,y:s.y+.865+p*_}}n.traces.push({x:s.x+g*_,z:s.z+v*_,y:s.y+.865+p*_,color:t?15759615:o?16758592:6551039,bolt:t})}return{foes:c,hits:a,wall:d,popped:f}}var ob={gal:{stamp:[`That includes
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
TO ME ONLY.`]}};function rr(n,e,t){if(n.boss.type==="amir"&&!n.result&&!n.cutIn){t&&Ao(n,"hit",7);return}let i=ob[n.boss.type]?.[e];!i||n.result||n.cutIn||n.said.has(e)||e!=="refund"&&e!=="signed"&&n.time<n.talkAfter||(n.said.add(e),n.talker=n.boss,n.banter=i[t?0:1],n.talk=1.69,n.talkAfter=n.time+3.65)}var{min:ab,max:F4,hypot:X1}=Math,qf=n=>n==="fill"||n==="encore",lb=n=>n==="riff"||n==="solo",_p=n=>qf(n)||lb(n);function q1(n){let{p:e,boss:t}=n;n.zones=[{x:e.x,z:e.z,y:n.p.grounded?n.p.y:0,r:t.beatIndex===3?1.08:.93,drum:!0}],t.label=(t.move==="encore"?"Encore":"Drum fill")+"   "+(t.beatIndex+1)+" / 4"}function Y1(n){let e=n.boss;e.beatIndex=0,e.pulse=0,e.priorHP=n.hp,qf(e.move)?(e.wind=e.delay=1.08,q1(n)):e.wind=e.delay=.96,n.audio("kit",.54,1.28)}function Z1(n){let{boss:e,p:t}=n;if(e.route=null,e.pulse=.31,qf(e.move)){let c=n.zones[0],f=e.beatIndex===3;if(n.zones=[],c.life=c.ttl=.36,c.impact=!0,n.fx.push(c),n.burst(c,null,12,.14,f?16751679:15352575),n.audio(f?"crashkit":"kit",.99,[.91,1.06,.79,1][e.beatIndex]),n.shake=f?.064:.027,t.y<=c.y+.45&&X1(t.x-c.x,t.z-c.z)<c.r&&n.damage(f?19:12,!1,e),n.result||e.downAt)return;if(!f){e.beatIndex++,e.wind=e.delay=e.enraged?.46:.52,q1(n);return}if(e.move==="encore")for(let h=0;h<6;h++)n.launch(e,e.aim+(h-2.5)*.355,3,3.56);rr(n,e.move,n.hp<e.priorHP),e.recover=.72,e.cd=1.61,e.exposed=.76;return}let i=e.move==="solo",s=i?4:3,r=i?[0,-.32,.32,0]:[0,-.22,.22],o=e.enraged?.31:.37,a=c=>{c&&(e.target=n.ahead(e),e.aim=Math.atan2(e.target.x-e.x,e.z-e.target.z)),e.pulse=.31,e.beatIndex=c,n.audio("riff",.78,[1,.84,1.12,.75][c]),n.launch(e,e.aim+r[c]*e.turn,"chord"+c%2,4.57,{wave:!0,y:.6,damage:15}),n.burst(e,null,4,.74,c%2?4718591:16715635)};a(0);for(let c=1;c<s;c++)n.later(o*c,()=>a(c));e.recover=(s-1)*o+.5,e.cd=e.recover+(e.enraged?.87:1.17),n.later(ab(1.74,X1(t.x-e.x,t.z-e.z)/5.6+.27),()=>rr(n,e.move,n.hp<e.priorHP))}function J1(n,e){return(n.wind||n.recover)&&qf(n.move)?n.wind?n.pulse?n.beatIndex%2?5:6:4:7:n.wind?e<.3?0:1:n.pulse?n.pulse>.185?2:3:n.recover>.4?1:0}function K1(n,e){let t=e?"#20f6ff":"#ff2475";n.lineJoin="round",n.lineCap="round",n.shadowColor=t,n.shadowBlur=21;for(let[i,s]of[[24,t],[7,"#fffadc"]]){n.beginPath();for(let r=0;r<=175;r++){let o=r/175;n.lineTo(24+o*464,118+Math.sin(o*8*Math.PI)*Math.sin(o*Math.PI)*39)}n.strokeStyle=s,n.lineWidth=i,n.stroke()}n.save(),n.translate(256,90),n.rotate(-.15),n.strokeStyle="#180919",n.fillStyle="#fff8a9",n.lineWidth=9,n.beginPath(),n.moveTo(-43,39),n.lineTo(-43,-56),n.lineTo(56,-64),n.lineTo(56,28),n.lineTo(33,28),n.lineTo(33,-34),n.lineTo(-20,-30),n.lineTo(-20,39),n.closePath(),n.stroke(),n.fill();for(let[i,s]of[[-48,40],[30,29]])n.beginPath(),n.ellipse(i,s,29,21,-.36,0,Math.PI*2),n.stroke(),n.fill();n.restore()}var{min:Wr,max:Eo,abs:or,sin:ql,cos:Yl,hypot:cb,atan2:H4,exp:fb,PI:hb}=Math,pa=(n,e,t)=>Eo(e,Wr(t,n)),$i=(n,e)=>cb(n,e),ub={gal:[3.9,2.3,1.28,[1,0,-1,-1,1]],elad:[4.4,2.25,1.47,[0,1,-1,0,-1]],michael:[2.5,3.6,1.03,[-1,1,1,-1]],sean:[4.8,2.8,1.58,[-1,0,1,-1]],daniel:[3.4,2.4,1.34,[1,-1,0,-1]],yehuda:[3.95,2.05,1.11,[0,1,1,-1]],tal:[4.5,2.58,1.48,[-1,1,0,1]],yaron:[4.25,3.45,1.91,[1,-1,-1,1]],yariv:[4.15,3.1,1.75,[1,0,-1,1,-1]],amir:[4.9,2.9,1.8,[1,-1,0,1,-1]]};function db(n){let{p:e,boss:t}=n,[i,s,r,o]=ub[t.type],a=t.type==="michael",c=t.enraged,f=o[t.cycle%o.length],h=s*(c?1.12:1),u=Eo(.36,t.cd-.13),d=Wr(4.35,h*u*($i(e.x-t.x,e.z-t.z)>6?1.52:1.02)),m=t.reserve?4.7:i+(a&&t.cycle%2?.58:0),l=t.x-e.x,x=t.z-e.z,p=Eo(.1,$i(l,x)),g=-l/p,v=-x/p,S=p<2.55,_=or(t.x)>n.room.x-1.5||or(t.z)>n.room.z-1.5,A=g*n.pvz-v*n.pvx,M=pa(A*.32,-.72,.72),y=a?M+f*.68:f*r*(c?1.15:1)-M*.37,b=pa(p-m,-d,d),N=g*b-v*y,P=v*b+g*y,I=1/0,C;for(let k=0;k<=3;k++)for(let U=0;U<(k?24:1);U++){let G=U*hb/12,B=t.x+Yl(G)*d*k/3,W=t.z+ql(G)*d*k/3;if(or(B)>n.room.x-.21||or(W)>n.room.z-.21||Qt(n.room,t,{x:B,z:W},.405,.02,.02))continue;let oe=Wr(n.room.x-or(B),n.room.z-or(W)),ue=$i(B-e.x,W-e.z);if(ue<Wr(p,2.33)-.001)continue;let $=$i(B-t.x-N,W-t.z-P)*.84+or(ue-m)*(S?1.5:.66)+Eo(0,1.14-oe)**2*2.3-oe*(_?.37:.07)+(Qt(n.room,{x:B,z:W},e,.14)?4.6:0)+(ue<2.48?(2.48-ue)*4:0)+n.living.reduce((pe,_e)=>pe+(_e===t?0:Eo(0,2.6-$i(B-_e.x,W-_e.z))*3.2),0);$<I&&(I=$,C={x:B,z:W})}let w=C||t,E=$i(w.x-t.x,w.z-t.z),L=Wr(u,Eo(.37,E*1.44/h));t.route={x:t.x,z:t.z,dx:w.x-t.x,dz:w.z-t.z,seconds:L,time:0,travel:E},E>.1&&(t.turn=-v*(w.x-t.x)+g*(w.z-t.z)>0?1:-1)}function $1(n,e){let{boss:t,p:i}=n;if(t.recover>0||t.cd<=.07){t.speed=0;return}t.route||db(n);let s=t.route;s.time+=e;let r=Wr(1,s.time/s.seconds),o=r*r*(3-2*r),a=s.x+s.dx*o,c=s.z+s.dz*o,f=a-t.x,h=c-t.z,u=$i(f,h);if(u<1e-5||s.travel<.2){t.speed=0,t.cd>.42&&s.time>.23&&(Qt(n.room,t,i,.12)||$i(t.x-i.x,t.z-i.z)>6.1)&&(t.route=null);return}if($i(a-i.x,c-i.z)<2.05&&$i(a-i.x,c-i.z)<$i(t.x-i.x,t.z-i.z)){t.speed=0,s.travel=0;return}let d=Wr(u,e*4.25);t.x+=f*d/u,t.z+=h*d/u,t.speed=d/e,t.stride+=d*.79;let m=f*Yl(i.a)+h*ql(i.a);or(m)>u*.23&&(t.dir=m<0?-1:1)}function j1(n,e,t,i){let s=1-fb(-i*6);n.pvx+=(pa((n.p.x-e)/i,-3,3)-n.pvx)*s,n.pvz+=(pa((n.p.z-t)/i,-3,3)-n.pvz)*s}function Q1(n,e){let{boss:t,p:i}=n;t.rush=Eo(0,t.rush-e);let s=1-t.rush/.49,r=s*(2-s)*t.drive,o=pa(t.fromX+ql(t.aim)*r,-n.room.x+.21,n.room.x-.21),a=pa(t.fromZ-Yl(t.aim)*r,-n.room.z+.21,n.room.z-.21),c=Qt(n.room,t,{x:o,z:a},.41,.02,.02);if(c){Ps(n,c.block,3,t),t.rush=0,t.exposed=1.2,t.recover=.92,t.route=null,n.pop("CRASH!   \u2022   SHOOT NOW"),n.audio("blam",.54,.78);return}(!t.echo||t.echo[0]?.at<n.time-.042)&&(t.echo??=[],t.echo.unshift({x:t.x,z:t.z,at:n.time}),t.echo.length=Wr(4,t.echo.length)),t.x=o,t.z=a;let f=$i(i.x-t.x,i.z-t.z);if(f<1.92||!t.rush){if(or((i.x-t.x)*Yl(t.aim)+(i.z-t.z)*ql(t.aim))<t.path.w*.5&&f<2.3&&i.y<t.y+1.32){let u=n.hp;n.damage(23,!1,t),n.hp<u&&(n.knockX=ql(t.aim)*9.3,n.knockZ=-Yl(t.aim)*9.3,n.hitstop=.064,n.shake=.106,n.audio("blam",.75,.78),n.thump=t.turn,n.impact=.32)}else n.pop("WHIFF!   \u2022   SHOOT NOW",.7),t.exposed=.96;t.rush=0,t.anim=.56,n.burst(t,null,10),t.route=null}}var{sin:On,cos:ar,hypot:Zl,min:Zf,max:pb,PI:Ro,tan:mb}=Math,Jf=(n,e,t)=>pb(e,Zf(n,t)),Yf=(n,e)=>Jf(n,-e-.13,e+.13),Co=(n,e,t)=>n+(e-n)*t,ex=.865;function bp(n,e){let t=n.boss,i=t.aim,s=(e%2?-1:1)*t.turn,r=t.x-.34*ar(i)+.17*On(i),o=t.z-.34*On(i)-.17*ar(i),a=e?s*(e===1?1.22:-1.14):0,c=Yf(t.target.x+ar(i)*a,n.room.x),f=Yf(t.target.z+On(i)*a,n.room.z),h=Zl(c-r,f-o),u=s*Zf(1.18,.27*h);t.release=.27,n.shots.push({disc:!0,owner:t,x:r,y:t.y+.94,base:t.y,rise:t.target.y-t.y,z:o,sx:r,sz:o,tx:c,tz:f,age:0,trail:[],a:i,bend:u,yaw:i,bank:.66,side:s,travel:Jf(h/((t.enraged?6.6:5.5)*n.tune.shotSpeed),.52,1.3)}),n.audio("orbit",.66,1.17+.1*e)}function Kf(n){let{p:e}=n,t=null,i=1/0;for(let s of n.shots){if(!s.disc||s.reflected||s.age<.135)continue;let r=s.x-e.x,o=s.z-e.z,a=r*On(e.a)-o*ar(e.a),c=r*ar(e.a)+o*On(e.a),f=e.y+ex+a*mb(e.pitch)-s.y,h=(n.gun?.66:.49)*n.tune.reach;a>.18&&a<i&&Zl(c,f*1.32)<h&&!Qt(n.room,e,s,0,e.y+ex,s.y)&&(t=s,i=a)}return t}var tx=(n,e)=>e.owner.downAt&&n.living[0]||e.owner;function $f(n,e){let t=e.owner=tx(n,e);ni(n,.5,200),e.reflected=!0,e.age=0,e.sx=e.x,e.sy=e.y,e.sz=e.z,e.travel=Jf(Zl(t.x-e.x,t.z-e.z)/8,.27,.72),e.trail.length=0,n.hit=.16,n.hitstop=.044,n.parries++,n.burst(e,null,10,e.y,6422524),n.audio("upgrade",.5,1.55),n.pop("RETURN TO SENDER!",.55)}function gb(n,e){if(n.shield||n.rush)return $f(n,e),n.rush&&n.perfect(),!0;if(n.protection)return!1;let t=On(e.yaw),i=-ar(e.yaw);return n.damage(19,!1,e),n.audio("blam",.85,.64),n.audio("crash",.58,.87),n.knockX=t*8.9,n.knockZ=i*8.9,n.hitstop=.073,n.impact=.45,n.thump=e.side,n.shake=.12,n.pop("YOU GOT FLATTENED",.87),n.burst(e,null,19,e.y,10415871),!1}function Sp(n,e,t){let i=e.age/e.travel,s=Zf(1,i),r=Jf((i-1)/1.25,0,1),o=e.bend*(On(Ro*s)-1.48*On(Ro*r)),a=On(Ro*r)*1.1*(1-r);return e.x=Yf(Co(Co(e.sx,e.tx,s),t.x,r*r)+ar(e.a)*o+On(e.a)*a,n.x),e.z=Yf(Co(Co(e.sz,e.tz,s),t.z,r*r)+On(e.a)*o-ar(e.a)*a,n.z),e.y=e.base+e.rise*s*(1-r)+.94+.18*On(Ro*s)+.33*On(Ro*r),r<1}function nx(n,e,t){let i=e.owner=tx(n,e),s=n.p,r=e.x,o=e.z,a=e.y;e.age+=t;let c=e.age/e.travel;if((!e.trail.length||e.age-e.trail[0].age>=.017)&&(e.trail.unshift({x:r,y:e.y,z:o,age:e.age}),e.trail.length>10&&e.trail.pop()),e.reflected){let h=Zf(1,c),u=On(h*Ro)*e.side*.4;if(e.x=Co(e.sx,i.x,h)+ar(e.a)*u,e.z=Co(e.sz,i.z,h)+On(e.a)*u,e.y=Co(e.sy,1.1+i.y,h)+On(h*Ro)*.44,h>=1)return n.hurt(86*n.tune.returns*n.tune.power,!0,i),n.burst(i,null,17,1.15,16768830),n.audio("blam",.82,1.24),n.shake=.052,n.hitstop=.057,n.result||(n.as(i,()=>rr(n,"refund",!0)),i.exposed=.8,n.pop("FACT CHECKED!   \u2212"+Math.round(86*n.tune.returns*n.tune.power),.83)),!1}else if(!Sp(n.room,e,i))return!1;let f=Qt(n.room,{x:r,z:o},e,.19,a,e.y);if(f&&(Ps(n,f.block,3,e),!e.reflected||f.block.solid))return!1;if(Zl(e.x-r,e.z-o)>1e-4&&(e.yaw=Math.atan2(e.x-r,o-e.z)),e.bank=.62+.19*On(e.age*8)+.06*On(e.age*23),!e.reflected){let h=Zl(s.x-e.x,s.z-e.z);if(!e.near&&h<1.55&&(e.near=!0,n.audio("orbit",.46,1.78)),h<.59&&s.y<e.y+.1&&s.y+1.77>e.y)return gb(n,e)}return!0}var{sin:Io,cos:jf,hypot:Qf,abs:eh,min:th,max:Jl,atan2:Tp,PI:ix}=Math,rx=(n,e,t)=>Jl(e,th(t,n)),xb=n=>Tp(Io(n),jf(n)),Ap=n=>n.disc?.59:n.wave?.6:n.size?.2+n.size*.26:.34;function Ep(n,e,t){e.age+=t;let i=(e.base||0)+(e.lift||0)*th(1,e.age/(e.travel||1));if(e.back||(e.y+=i-(e.lastY??e.base??0)),e.lastY=i,!e.back){if(e.paper)e.y=i+.86+.23*Io(ix*th(1,e.age/e.travel))+.045*jf(e.age*14+e.copy);else if(e.ball&&!e.task)e.y=i+.28+.68*eh(Io(e.age*5.1+1.1));else if(e.hatch)e.y=i+.75+.22*Io(ix*e.age/e.hatch);else if(e.gold)e.y=i+.71+.18*Io(e.age*6+e.phase);else if(e.swing){let s=e.age*.95;e.vx=Io(e.bearing+s*e.swing)*e.speed,e.vz=-jf(e.bearing+s*e.swing)*e.speed}if(e.homing&&e.age<e.until){let s=Tp(e.vx,-e.vz),r=xb(Tp(n.x-e.x,e.z-n.z)-s);if(eh(r)<1.5){let o=s+rx(r,-e.homing*t,e.homing*t),a=Qf(e.vx,e.vz);e.vx=Io(o)*a,e.vz=-jf(o)*a}}}}function Rp(n,e){let t=n.back||n.tracer?1:th(1,.45+3.4*n.age);n.x+=n.vx*e*t,n.z+=n.vz*e*t}function Cp(n,e,t){for(let i of["x","z"]){let s=n[i]+.29;if(!(eh(e[i])<=s)){if(!(e.bounce>0))return!1;e.bounce--,e["v"+i]*=-1,e[i]=Math.sign(e[i])*s,e.swing=0,t?.()}}return!0}function Ip(n,e,t){let i=e.x-n.x,s=e.z-n.z,r=i*i+s*s,o=r?rx(((t.x-n.x)*i+(t.z-n.z)*s)/r,0,1):0;return{near:Qf(n.x+i*o-t.x,n.z+s*o-t.z),y:n.y+(e.y-n.y)*o,t:o}}var yb=(n,e,t)=>n.disc?t<e+.1&&t+1.77>e:e+.13>t&&e-.13<t+1.32,Mp=1/60;function vb(n,e){let{room:t}=n,i={x:n.p.x,z:n.p.z},s={...e},r=[{x:e.x,y:e.y,z:e.z,t:0}],o=e.age,a=()=>r.push({x:s.x,y:s.y,z:s.z,t:s.age-o});if(e.lob){for(let c=1;c<=14;c++){let f=e.age+(e.travel-e.age)*c/14,h=f/e.travel;r.push({x:e.sx+(e.tx-e.sx)*h,y:e.sy+(e.ty+.12-e.sy)*h+e.apex*4*h*(1-h),z:e.sz+(e.tz-e.sz)*h,t:f-e.age})}return r}for(let c=1;c<360;c++){let f={x:s.x,y:s.y,z:s.z};if(e.disc){if(s.age+=Mp,!Sp(t,s,e.owner))break;if(Qt(t,f,s,.19,f.y,s.y)){a();break}}else if(Ep(i,s,Mp),Rp(s,Mp),Qt(t,f,s,s.wave?.34:.08,f.y,s.y)||!Cp(t,s)||s.hatch&&s.age>s.hatch||s.age>=(s.brief||5.2)){a();break}c%3===0&&a()}return r}function wp(n,e){let{p:t}=n;return t.grounded?t.y:Jl(Ke(n.room,t.x,t.z,.29,t.y+.02),t.y+(t.vy||0)*e-.5*n.tune.gravity*e*e)}var _b=n=>n.room.blocks.reduce((e,t)=>e*4+t.hp,0),sx=new WeakMap;function ma(n,e){if(e.gone||e.fake||e.mail||e.back||e.reflected)return null;let t=sx.get(e);if(t?.now===n.time&&t.x===n.p.x&&t.z===n.p.z)return t;if(e.ring){let i=Qf(n.p.x-e.x,n.p.z-e.z),s=(i-e.r)/e.speed;t={path:null,t:s,hit:!e.spent&&i>=e.r-.12&&wp(n,Jl(0,s))<e.y+.42&&n.p.y>e.y-.6}}else if(e.hang!==void 0)t={path:null,hit:!1,t:9,aiming:!0};else{let i=_b(n);(!t?.path||t.broken!==i||t.owner!==e.owner||t.vx!==e.vx&&t.vz!==e.vz&&!e.swing&&!e.disc||e.age-t.age>(e.homing&&e.age<e.until||e.disc?.07:9))&&(t={path:vb(n,e),age:e.age,broken:i,owner:e.owner,vx:e.vx,vz:e.vz,version:(t?.version||0)+1});let s=e.age-t.age,r=Ap(e);if(t.hit=!1,t.t=9,t.past=s,e.lob)t.t=e.travel-e.age,t.hit=Qf(n.p.x-e.tx,n.p.z-e.tz)<e.r&&eh(wp(n,t.t)-e.ty)<.85;else for(let o=1;o<t.path.length;o++){let a=t.path[o-1],c=t.path[o];if(c.t<s)continue;let{near:f,y:h,t:u}=Ip(a,c,n.p),d=a.t+(c.t-a.t)*u-s;if(f<r&&d>-.03&&yb(e,h,wp(n,Jl(0,d)))){t.hit=!0,t.t=Jl(0,d);break}}}return t.now=n.time,t.x=n.p.x,t.z=n.p.z,sx.set(e,t),t}var{sin:Po,cos:Lo,hypot:ui,abs:jl,min:Pp,max:lr,atan2:ga,PI:bb,round:ax,random:Sb}=Math,ox=(n,e,t)=>lr(e,Pp(t,n)),$l=(n,e)=>e.owner.downAt&&n.living[0]||e.owner;function nh(n){let{p:e,room:t}=n,i,s=1/0;for(let r of n.shots){if(!(r.ball||r.hatch||r.paper)||r.back||r.gone||r.age<.11)continue;let o=r.x-e.x,a=r.z-e.z,c=o*Po(e.a)-a*Lo(e.a);if(c<.15||c>=s)continue;let f=o*Lo(e.a)+a*Po(e.a),h=e.y+.865+Math.tan(e.pitch)*c-r.y;ui(f,h*.74)>(n.gun?.65:.44)*n.tune.reach||Qt(t,e,r,0,e.y+.865,r.y)||(s=c,i=r)}return i}function Lp(n,e){e.back=!0,e.hatch=0,e.age=0,e.bounce=0,e.returns=(e.returns||0)+1,n.burst(e,null,8,e.y,4259839),Yd(n,e,4259839),n.audio("ping",.64,1.4),n.parries++,n.hit=.13,n.hitstop=.032,ni(n,.45+.2*e.returns,200*e.returns),e.task&&Ao(n,"back",11),n.pop(e.paper?"SIGNED BY THE COW!":e.task?"REASSIGNED!":e.fetch?"GOOD THROW!":e.ball?e.returns>1?"RALLY  \xD7"+e.returns:"RETURN SERVE!":"CANCEL SUBSCRIPTION!",.65)}function ih(n,e,t=!1){if(!e.gone){if(e.gone=!0,n.burst(e,null,6,e.y,e.mail?16766044:13077503),Yd(n,e,e.mail?16766044:13077503),e.mail){n.director.popped(e);return}e.can&&(n.audio("fizz",.5,1.2),n.burst(e,null,12,e.y+.1,16180164),n.fx.push({splat:!0,x:e.x,z:e.z,y:e.y-.2,size:1.1,life:.8,ttl:.8}),tr(n,{x:e.x,z:e.z,y:e.y},1,{y:.1,up:4,ttl:1.4})),t||(n.audio("ping",.3,1.7),n.hit=.09),ni(n,.09,50),n.power(.2)}}function zp(n,e){e.grazed=!0,!(n.whiff>.2)&&(n.whiff=.32,n.grazes++,n.whiffSide=Math.sign((e.x-n.p.x)*Lo(n.p.a)+(e.z-n.p.z)*Po(n.p.a))||1,n.audio("whiff",.3,.9+Sb()*.3),ni(n,.24,75),n.power(.55))}function lx(n,e,t){let{p:i}=n;if(e.fake)return n.burst(e,null,9,e.y,10906623),!1;if(n.rush&&(e.ball||e.hatch||e.paper))return Lp(n,e),n.perfect(),!0;let s=n.hp;return n.damage(t??e.damage,e.freeze,{x:e.x-e.vx*.32,z:e.z-e.vz*.32}),e.paper&&n.hp<s&&(n.denied=.57,n.paperStamp=!0,n.audio("royal",.7,1.14),n.burst(e,null,8,e.y,16766546)),!1}function Mb(n,e,t){let{p:i,room:s}=n,r=e.r;e.age+=t,e.r+=e.speed*t;let o=ui(i.x-e.x,i.z-e.z);return o>=r-.12&&o<=e.r+.12&&!e.spent&&(i.y<e.y+.42&&i.y>e.y-.6?(e.spent=!0,n.protection||n.as(e.owner,()=>n.damage(e.damage,!1,e))):i.y>=e.y+.42&&i.y<e.y+2.4&&!i.grounded&&!e.grazed&&zp(n,e)),e.r<lr(s.x,s.z)*1.9&&!n.result}function wb(n,e,t){let{p:i}=n;e.age+=t;let s=Pp(1,e.age/e.travel),r=e.x,o=e.z;if(e.x=e.sx+(e.tx-e.sx)*s,e.z=e.sz+(e.tz-e.sz)*s,e.y=e.sy+(e.ty+.12-e.sy)*s+e.apex*4*s*(1-s),e.vx=(e.x-r)/t,e.vz=(e.z-o)/t,s<1)return!0;n.fx.push({shock:!0,small:e.r,x:e.x,z:e.z,y:e.ty,life:.3,ttl:.3}),wg(n,e),e.can&&n.fx.push({splat:!0,x:e.tx,z:e.tz,y:e.ty,size:e.r*2.1,life:.9,ttl:.9}),n.audio(e.puddle?"bottle":e.can?"fizz":e.skip?"ping":"crash",.34,e.puddle?.8:1.6);let a=ui(i.x-e.tx,i.z-e.tz);return a<e.r&&jl(i.y-e.ty)<.85?lx(n,e):a<e.r+.55&&jl(i.y-e.ty)<.85&&zp(n,e),n.result||n.cutIn||(e.puddle&&n.hazards.push({x:e.tx,z:e.tz,y:e.ty,r:e.r*1.04,ttl:3.4,life:3.4}),e.skip&&n.as($l(n,e),()=>{let c={x:e.tx,z:e.tz,y:e.ty},f=ga(e.tx-e.sx,e.sz-e.tz),h=ga(i.x-e.tx,e.tz-i.z)-f;n.launch(c,f+lr(-.5,Pp(.5,ga(Po(h),Lo(h)))),"tennis",3.3,{ball:!0,fetch:!0,bounce:1,damage:10,size:.4,brief:2.8})}),e.rolls&&n.as($l(n,e),()=>n.launch({x:e.tx,z:e.tz,y:e.ty},ga(i.x-e.tx,e.tz-i.z),"can1",2.5,{can:!0,hp:1,y:.2,damage:8,size:.46,brief:2.6})),e.crumbs&&n.as($l(n,e),()=>{for(let c=0;c<e.crumbs;c++)n.launch({x:e.tx,z:e.tz,y:e.ty},c*2*bb/e.crumbs+e.tx,e.crumb||"s11",2.3,{y:.42,damage:8,size:.4,brief:1.5})})),!1}function Tb(n,e,t,i){if(e.gone)return!1;if(n.result||n.cutIn)return!n.result;if(e.disc)return nx(n,e,t);if(e.ring)return Mb(n,e,t);if(e.lob)return wb(n,e,t);if(e.mail)return n.director.fly(e,t);let{room:s,p:r}=n;if(e.flash=lr(0,(e.flash||0)-t),e.hang!==void 0){if(e.hang>0)e.hang-=t;else if(e.wait>0){if(e.wait-=t,e.wait<=0){let c=n.ahead(e,6.6),f=ga(c.x-e.x,e.z-c.z),h=6.6*n.tune.shotSpeed,u=ui(c.x-e.x,c.z-e.z);e.vx=Po(f)*h,e.vz=-Lo(f)*h,e.base=e.y-.78,e.lift=c.y-e.base,e.lastY=void 0,e.age=.2,e.travel=.2+u/h,e.hang=void 0,n.audio("pew",.2,1.5)}return!0}}let o={x:e.x,z:e.z,y:e.y};if(Ep(r,e,t),e.back){let c=e.owner=$l(n,e),f=ui(c.x-e.x,c.z-e.z);if(f<.44){if(e.ball&&e.rally>0&&!c.rush&&!c.exposed){e.rally--,e.back=!1,e.age=0,e.grazed=!1,e.closest=9,e.bounce=1,c.strike=.265,c.anim=.4,c.turn*=-1;let d=n.ahead(c,8),m=ga(d.x-e.x,e.z-d.z),l=(7.2+1.7*e.returns)*n.tune.shotSpeed,x=ui(d.x-e.x,d.z-e.z);return e.vx=Po(m)*l,e.vz=-Lo(m)*l,e.base=c.y,e.lift=d.y-c.y,e.travel=lr(.12,x/l),e.y=c.y+.9,e.lastY=c.y,n.audio("ping",.7,1.15+.2*e.returns),n.burst(e,null,6,e.y,16771918),n.pop("HE GOT TO IT!",.5),!0}let u=ax((e.paper?72:e.ball?54+36*(e.returns-1):38)*n.tune.returns*n.tune.power);return n.burst(e,null,12,e.y,5434623),n.hurt(u,!0,c),e.paper&&n.as(c,()=>rr(n,"signed",!0)),e.returns>1&&!n.result&&n.pop("MATCH POINT   \u2212"+u,.9),n.audio("blam",.49,1.34),n.shake=.041,c.exposed=lr(c.exposed,.48),!1}let h=9+3*((e.returns||1)-1);e.vx=(c.x-e.x)*h/f,e.vz=(c.z-e.z)*h/f,e.y+=t*(c.y+1.16-e.y)*6}Rp(e,t),Eg(n,e,t);let a=Qt(s,o,e,e.wave?.34:.08,o.y,e.y);if(a&&(Ps(n,a.block,e.wave||e.back?3:1,e),n.result||n.cutIn||!e.back||a.block.solid))return!1;if(!Cp(s,e,()=>{n.audio(e.ball?"ping":"pew",.12,1.36),n.burst(e,null,3,e.y,16771918)}))return e.tracer&&n.burst(e,null,4,e.y,16757018),!1;if(e.hatch&&e.age>e.hatch)return i.push(e),n.burst(e,null,5,e.y,16762694),!1;if(!e.back){let{near:c,y:f}=Ip(o,e,r),h=f+.13>r.y&&f-.13<r.y+1.32;if(h&&c<Ap(e))return lx(n,e);c<e.closest?e.closest=c:!e.grazed&&!e.fake&&c>e.closest+.08&&e.closest<.95&&(h||f<r.y+.2)&&!n.shield&&zp(n,e)}return e.age<(e.brief||5.2)&&!n.result}function cx(n,e){let t=[],i=n.shots;n.shots=[];let s=i.filter(r=>Tb(n,r,e,t));if(n.shots=s.concat(n.shots),n.result){n.shots=[];return}for(let r of t)n.as($l(n,r),()=>{n.audio("chirp",.16,1.4),n.chick({x:r.x,z:r.z,y:r.lastY||0})})}function Kl(n,e,t){let{x:i,y:s,z:r}=e,o=n.tune,{p:a}=n;n.fx.push({shock:!0,x:i,z:r,y:Ke(n.room,i,r,0,s+.2),life:.365,ttl:.365}),Wn(n,{x:i,y:0,z:r},{y:s+.2,size:1.9,ring:!1,hot:16766834});for(let h=0;h<9;h++)n.fx.push({sheet:!0,x:i,y:s+.3,z:r,vx:Po(h*2.4)*(1.2+h%3),vz:Lo(h*2.4)*(1.2+h%3),vy:2+h%4*.7,life:.8,ttl:.8});n.audio("crash",.6,.9),n.audio("blam",.62,.82),n.shake=lr(n.shake,.075);let c=o.power*(n.high?2:a.grounded?1:1.5);for(let h of n.living){let u=ui(h.x-i,h.z-r,(h.y+.8-s)*.7);if(h!==t&&u>2.3)continue;let d=(h===t?68:50*(1-u/3.4))*(h.exposed?1.65:h.recover>.05?1.32:1);if(n.boss=h,n.hurt(d*c,h===t,h),n.result||n.cutIn)return;n.power(h===t?3:1.5)}for(let h of n.room.blocks)if(h.hp&&ui(h.x-i,h.z-r)<h.r+1.1&&(Ps(n,h,3,h),n.result||n.cutIn))return;let f=0;for(let h of n.shots)!h.disc&&!h.ring&&!h.back&&!h.gone&&ui(h.x-i,h.z-r)<2.5&&jl(h.y-s)<2.6&&(h.hp>3?h.hp-=3:(ih(n,h,!0),f++));f>2&&n.pop("INBOX CLEARED   \xD7"+f,.7),ui(a.x-i,a.z-r)<2&&s<a.y+.9&&s>a.y-1.4&&(a.vy=lr(a.vy,10.2),a.grounded=!1,n.grace=0,n.audio("launch",.3),ni(n,.35,150),n.pop("PAPER JUMP!",.6))}function fx(n,e){if(n.result||n.cutIn){n.result&&(n.rockets=[]);return}n.rockets=n.rockets.filter(t=>{if(n.result||n.cutIn)return!1;t.age+=e;let{room:i}=n,s={...t};if(t.dog){let a=n.living.reduce((f,h)=>!f||ui(h.x-t.x,h.z-t.z)<ui(f.x-t.x,f.z-t.z)?h:f,null);if(!a)return!1;let c=ui(a.x-t.x,a.z-t.z);return t.vx=(a.x-t.x)/c*9.5,t.vz=(a.z-t.z)/c*9.5,t.x+=t.vx*e,t.z+=t.vz*e,t.y+=ox(a.y-t.y,-7*e,7*e),c<.8?(n.hurt(45*n.tune.power,!0,a),a.exposed=lr(a.exposed,.9),n.burst(t,null,12,t.y+.7,16742075),n.result||n.pop("GOOD GIRL!   \u2212"+ax(45*n.tune.power),.7),!1):t.age<4}t.vy-=2.6*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;for(let a of n.living){let c=t.x-s.x,f=t.z-s.z,h=ox(((a.x-s.x)*c+(a.z-s.z)*f)/(c*c+f*f||1),0,1),u=n.tune.size,d=s.y+(t.y-s.y)*h;if(ui(s.x+c*h-a.x,s.z+f*h-a.z)<.62*u&&d>a.y-.2&&d<a.y+1.85*u)return Kl(n,{x:s.x+c*h,y:d,z:s.z+f*h},a),!1}for(let a of n.shots)if(a.mail&&!a.gone&&ui(a.x-t.x,a.y-t.y,a.z-t.z)<.9)return Kl(n,t),!1;let r=Qt(i,s,t,.05,s.y,t.y);if(r)return Kl(n,{x:s.x+(t.x-s.x)*r.range*.95,y:t.y,z:s.z+(t.z-s.z)*r.range*.95}),!1;let o=Ke(i,t.x,t.z,0,s.y+.05);return t.y<=o+.04?(Kl(n,{x:t.x,y:o+.05,z:t.z}),!1):jl(t.x)>i.x+.4||jl(t.z)>i.z+.4||t.y>7.2?(Kl(n,t),!1):t.age<4})}var{sin:ks,cos:zo,hypot:sh,min:Do,max:cr,atan2:Dp,PI:hx,round:Ab,floor:u5,abs:ux}=Math,Ql=(n,e,t)=>cr(e,Do(t,n));var rh={news:{icon:"s6",name:"Newsletter",tip:"Slow. Endless. You never signed up.",hp:1,speed:3.9,damage:7,size:.86,points:80,color:16767386},reply:{icon:"envelope",name:"Reply all",tip:"Shoot it and two more people reply.",hp:1,speed:3.5,damage:8,size:.92,points:110,color:8381695},urgent:{icon:"s5",name:"URGENT!!",tip:"Waits, then comes straight at you. Sidestep it.",hp:1,speed:12.5,damage:12,size:.86,points:170,color:16734780},question:{icon:"s4",name:"\u201CA friend is asking\u2026\u201D",tip:"Weaves about. Takes two hits.",hp:2,speed:3,damage:9,size:1,points:150,color:12880895},tag:{icon:"s9",name:"@all",tip:"Fast and clingy. Shoot it first.",hp:1,speed:5.4,damage:8,size:.72,points:130,color:5552383},phish:{icon:"s7",name:"Phishing",tip:"It\u2019s on a hook. Do NOT shoot. Let it go by.",hp:1,speed:3.7,damage:0,size:.96,points:0,color:9306010},invite:{icon:"meeting",name:"5-minute sync",tip:"Six hits. Runs over.",hp:6,speed:2.1,damage:18,size:1.35,points:320,color:16731491},chair:{icon:"s12",name:"The good chair",tip:"There is no good chair. Fourteen hits.",hp:14,speed:1.75,damage:26,size:1.95,points:900,color:14148338},gold:{icon:"s8",name:"Approved leave",tip:"Shoot it for double damage and a refill.",hp:2,speed:4.6,damage:0,size:.95,points:400,color:16765500}},dx=["Good morning, team","Per my last email","Quick question","Adding a few people","Yariv replied all","Mandatory security training","Friendly reminder","Moving this to a call","Looping in legal","The good chairs are gone","Circling back","Sorry for the double send","Please ignore my last email","Who has AAA batteries?","Yariv replied all. Again."],px=[["news"],["news","news","urgent"],["news","question","question"],["reply","reply","news"],["reply","tag","envelope"],["phish","news","urgent","phish"],["question","tag","urgent"],["invite","news","reply","tag"],["phish","urgent","question","reply"],["invite","tag","urgent","reply"]],oh=class{constructor(e,t=1){Object.assign(e.boss,{ghost:!0,hp:1,max:1,y:-60,x:0,z:0}),this.g=e,this.roll=bo(t),this.wave=0,this.rest=1.7,this.queue=[],this.clock=0,this.sent=0,this.read=0}get open(){return this.g.shots.reduce((e,t)=>e+(t.mail&&t.mail!=="phish"&&t.mail!=="gold"&&!t.gone?1:0),0)}get left(){return this.open+this.queue.filter(e=>e.kind!=="phish"&&e.kind!=="gold").length}start(){let e=++this.wave,{roll:t}=this,i=this.g;this.title=dx[(e-1)%dx.length];let s=e%5===0,r=px[Do(e-1,px.length-1)].filter(f=>rh[f]),o=Ab(6+e*1.75+(s?5:0)),a=cr(.24,1.02-.052*e)*(s?.62:1),c=e<3?.62:e<6?1.25:e<9?2.1:hx;this.queue=[];for(let f=0;f<o;f++)this.queue.push({at:.35+f*a,kind:s&&f%2?"reply":t.pick(r),off:(t()*2-1)*c});e%5===0&&this.queue.push({at:.35+o*a*.4,kind:"chair",off:(t()-.5)*.5}),e%3===2&&this.queue.push({at:1+t()*o*a*.6,kind:"gold",off:.8}),this.queue.sort((f,h)=>f.at-h.at),this.size=this.queue.length,this.clock=0,i.pop("WAVE "+e+"   /   "+this.title.toUpperCase(),1.7),i.audio("call")}step(e){let t=this.g;if(this.rest>0){this.rest-=e,this.rest<=0&&this.start();return}for(this.clock+=e;this.queue.length&&this.queue[0].at<=this.clock;)this.send(this.queue.shift());if(this.queue.length&&!this.open&&this.queue[0].at-this.clock>.5&&(this.clock=this.queue[0].at-.5),!this.queue.length&&!this.left){this.rest=2.3;for(let s of t.shots)s.mail&&(s.gone=!0);let i=Do(18,t.maxHP-t.hp);t.hp+=cr(0,i),ni(t,.5,300+100*this.wave),t.audio("upgrade",.5,1.2),t.pop("INBOX ZERO"+(i>0?"   /   +"+i+" HP":""),1.3),this.wave%3===0&&(t.perkDue=!0)}}send({kind:e,off:t}){let{p:i,room:s}=this.g,r=i.a+t,o=13,a=Ql(i.x+ks(r)*o,-s.x-.1,s.x+.1),c=Ql(i.z-zo(r)*o,-s.z-.1,s.z+.1);sh(a-i.x,c-i.z)<5&&(a=Ql(i.x-ks(r)*o,-s.x,s.x),c=Ql(i.z+zo(r)*o,-s.z,s.z)),this.post(e,a,2.7+this.roll()*1.5,c)}post(e,t,i,s,r={}){let o=rh[e],a=this.g,c=o.speed*(1+Do(.5,this.wave*.022))*a.tune.shotSpeed;a.shots.push({mail:e,icon:o.icon,x:t,y:i,z:s,vx:0,vz:0,hp:o.hp,full:o.hp,speed:c,damage:o.damage,size:o.size,age:0,bounce:0,closest:9,phase:this.sent*1.7,owner:a.boss,...e==="urgent"?{wait:.95}:{},...e==="gold"?{side:this.sent%2?1:-1}:{},...r}),this.sent++}fly(e,t){let i=this.g,{p:s,room:r}=i;e.age+=t,e.flash=cr(0,(e.flash||0)-t);let o=sh(s.x-e.x,s.z-e.z),a=Dp(s.x-e.x,e.z-s.z);if(e.wait>0){if(e.wait-=t,e.y+=(s.y+1.9-e.y)*t*2,e.wait<=0){let m=i.ahead(e,e.speed),l=Dp(m.x-e.x,e.z-m.z);e.vx=ks(l)*e.speed,e.vz=-zo(l)*e.speed,e.dive=(s.y+.75-e.y)/cr(.1,sh(m.x-e.x,m.z-e.z)/e.speed),i.audio("pew",.3,.7)}return!0}let c={x:e.x,y:e.y,z:e.z};if(e.mail==="urgent")e.y=cr(s.y+.3,e.y+e.dive*t);else if(e.mail==="gold")e.heading??=a+e.side*1.05,e.vx=ks(e.heading)*e.speed,e.vz=-zo(e.heading)*e.speed,e.y=s.y+1.7+.35*ks(e.age*3);else{let m=e.mail==="question"?.95*zo(e.age*2.6+e.phase):e.mail==="tag"?.5*ks(e.age*5+e.phase):.18*ks(e.age*2+e.phase),l=e.past?e.past:a+m*Do(1,o/3);e.vx=ks(l)*e.speed,e.vz=-zo(l)*e.speed;let x=s.y+.8+Do(2.2,cr(0,o-1.6)*.25);e.y+=(x-e.y)*Do(1,t*3.2),e.mail==="phish"&&!e.past&&o<1.7&&(e.past=a+.55*(ks(e.phase)<0?-1:1))}if(e.x+=e.vx*t,e.z+=e.vz*t,e.y=cr(e.y,Ke(r,e.x,e.z)+.42),e.mail==="phish"&&e.past&&o>3.2)return i.pop("REPORTED AS PHISHING   +250",.8),ni(i,.35,250),i.power(1),this.read++,i.audio("ping",.4,1.2),!1;if(ux(e.x)>r.x+.8||ux(e.z)>r.z+.8)return!1;let f=e.x-c.x,h=e.z-c.z,u=Ql(((s.x-c.x)*f+(s.z-c.z)*h)/(f*f+h*h||1),0,1),d=sh(c.x+f*u-s.x,c.z+h*u-s.z);return e.mail!=="phish"&&e.mail!=="gold"&&d<.24+e.size*.24&&e.y<s.y+1.6&&e.y>s.y-.5?i.protection&&!i.shield&&!i.rush?(i.burst(e,null,5,e.y),!1):i.shield||i.rush?(e.gone=!0,this.popped(e),i.parries++,i.rush&&i.perfect(),!1):(i.damage(e.damage,!1,c),i.burst(e,null,8,e.y,16734780),!1):e.age<26&&!i.result}popped(e){let t=this.g,i=rh[e.mail];if(t.audio("ping",.42,1.1+.3*(e.phase*7%1)),t.hit=.12,e.mail==="phish"){t.hitsTaken++,t.audio("hurt"),t.streak=0,t.protection=0,t.damage(14,!1,e),t.result||t.pop("YOU CLICKED THE LINK",1.1);return}if(this.read++,ni(t,.16+.02*i.hp,e.tiny?40:i.points),t.power(.3+.1*i.hp),t.streak++,t.streakTime=2.2,t.bestStreak=cr(t.bestStreak,t.streak),e.mail==="gold"&&(t.high=6,t.ammo=t.cap,t.reload=0,t.dash=0,t.audio("upgrade",.6,1.4),t.pop("LEAVE APPROVED   /   DOUBLE DAMAGE",1.1)),e.mail==="reply"&&!e.tiny)for(let s of[-1,1]){let r=Dp(e.x-t.p.x,t.p.z-e.z)+s*hx/2;this.post("reply",e.x+ks(r)*.8,e.y+.3,e.z-zo(r)*.8,{tiny:!0,size:.56,damage:5})}i.hp>4&&t.fx.push({shock:!0,x:e.x,z:e.z,y:Ke(t.room,e.x,e.z,0,e.y),life:.365,ttl:.365})}cleared(e){e.mail!=="phish"&&!e.gone&&(e.gone=!0,this.read++,ni(this.g,.08,rh[e.mail].points*.5))}};var{min:di,max:Wt,abs:tc,PI:No,sin:Pn,cos:Fn,hypot:ec,floor:Eb,atan2:nc,round:xa,random:ya}=Math,Xn=(n,e)=>nc(e.x-n.x,n.z-e.z),ah=n=>nc(Pn(n),Fn(n)),Ii=(n,e)=>ec(n.x-e.x,n.z-e.z),Ci=(n,e,t)=>Wt(e,di(t,n)),mx={saucers:[{a:-.54},{a:0},{a:.54}],ruler:[{a:0}],discs:[{a:0}],return:[{a:0}],combo:[{a:0}],eggs:[-2,-1,0,1,2].map(n=>({a:n*.39})),prompt:[{a:-.44},{a:.44}],steak:[{a:-.44},{a:0},{a:.44}],serve:[{a:0}],rally:[{a:0}],papers:[{a:0}],riff:[{a:0}],solo:[{a:0}],tasks:[{a:-.36},{a:0},{a:.36}],paperJam:Array.from({length:11},(n,e)=>({a:(e/10-.5)*2.1})),hallucinate:[-3,-2,-1,0,1,2,3].map(n=>({a:n*.27}))},cs=(n,e,t)=>({x:n.x+Pn(e)*t,z:n.z-Fn(e)*t});function Np(n,e){if((e.y||0)>(n.y||0)+(n.id==="stamp"?5:n.id==="scan"||n.id==="cross"?1.23:.48))return!1;if(n.r)return Ii(n,e)<n.r;let t=e.x-n.x,i=e.z-n.z;return tc(t*Fn(n.a)+i*Pn(n.a))<n.w*.5&&tc(t*Pn(n.a)-i*Fn(n.a))<n.d*.5}var ko=class{constructor(e,t,i={}){let s=xn[e];if(!s)throw Error("Unknown arena");let r=i.tune||Ur(),o=i.foes||[s.id];if(Object.assign(this,{level:e,events:t,data:s,tune:r,mode:i.mode||"story",story:!i.foes,room:Pg(s.id),focus:0,boost:0,perfects:0,stinger:0,enemyBearing:0,bolt:0,hitScore:0,press:0,streak:0,streakTime:0,bestStreak:0,crit:0,said:new Set,talk:0,talkAfter:0,pvx:0,pvz:0,knockX:0,knockZ:0,hitstop:0,impact:0,thump:1,denied:0,time:0,cutIn:!1,maxHP:r.maxHP,hp:r.maxHP,shield:0,protection:0,ouch:0,roll:0,shake:0,bob:0,walk:0,recoil:0,stuck:0,sticky:0,rush:0,dash:0,charge:r.shieldStart,parries:0,grazes:0,hitsTaken:0,whiff:0,style:0,points:0,idle:0,promoted:0,rankUp:0,jumps:0,gun:r.onlyPanini?1:0,cap:r.cap,ammo:r.cap,fire:0,reload:0,shotAt:-10,swapAt:-10,rounds:0,hit:0,jumpBuffer:0,grace:0,land:0,high:0,padLock:0,fx:[],shots:[],rockets:[],hazards:[],queued:[],traces:[],popTime:0,p:{x:0,y:0,vy:0,grounded:!0,z:3.38,a:0,pitch:0}}),r.noCover)for(let c of this.room.blocks)c.hp=0;let a=o.length>1?[[-1.2,-.5],[1.2,-.7],[0,-2.4]]:[[0,-.48]];this.foes=o.map((c,f)=>{let h=xn.findIndex(l=>l.id===c),u=xa((880+(i.round??h)*62)*r.foeHP),[d,m]=a[f];return{type:c,data:xn[h],index:h,slot:f,zones:[],preview:null,x:d,y:0,z:m,hp:u,max:u,stride:0,speed:0,anim:0,hit:0,dir:1,cd:1.65*r.foeTime+f*.95,cycle:f*2,wind:0,rush:0,recover:0,enraged:!1,turn:f%2?-1:1,route:null,flinch:0,flinchLock:0,heel:0,heelLock:0,exposed:0,strike:0,change:0,reserve:!1,muzzle:0,release:0,pulse:0,week:1,move:""}}),o.length>1&&o[0]===o[1]&&(o[1]==="gal"&&Object.assign(this.foes[1],{reserve:!0,switched:2}),o[1]==="daniel"&&(this.foes[1].cycle=1)),this.host=this.boss=this.foes[0],this.fetchIn=r.fetch,Object.assign(this,i.carry),this.hp=di(this.hp,this.maxHP),this.mode==="inbox"?this.director=new oh(this,i.seed):r.jesse&&Pf(this),this.began=0,i.entrance&&C1(this)}get zones(){return this.boss.zones}set zones(e){this.boss.zones=e}get living(){return this.foes.filter(e=>!e.downAt&&!e.ghost)}as(e,t){let i=this.boss;this.boss=e;try{return t()}finally{this.boss===e&&(this.boss=i)}}audio(...e){this.events.play(...e)}later(e,t){let i=this.boss;this.queued.push({t:e,owner:i,fn:()=>this.as(i,t)})}pop(e,t=.9){this.banner=e,this.popTime=t}burst(e,t,i=8,s=.82,r=16777215){if(!t)return Xd(this,e,i,s,r);for(let o=0;o<i;o++){let a=ya()*No*2,c=.5+ya()*1.5,f=(t?.54:.17)+ya()*.2;this.fx.push({x:e.x,y:s,z:e.z,vx:Pn(a)*c,vz:Fn(a)*c,vy:ya()*2.7-.4,icon:t,size:t?.27:.14,color:r,life:f,ttl:f})}}word(e,t,i=.77){let s=Xn(this.p,e),r=.47;this.fx.push({...cs(e,s+No*.5,(this.rounds%2?1:-1)*.52),y:1.19+(e.y||0),vy:.76,word:t,size:i,ttl:r,life:r})}finish(e){this.talk=0,this.cutIn=!1,this.result=e?"win":"lose",this.endTime=this.time-this.began,this.slow=.63,this.queued=[],this.shots=[],this.hazards=[],this.popTime=0;for(let t of this.foes)t.zones=[],t.wind=0,t.preview=null;if(this.jesse&&zg(this.jesse),this.sasson&&(this.boss=this.sasson.host),this.audio(e?"blam":"hurt",1,.8),this.boss.type==="amir"&&Gr(this,e?"limit":"lost",!0),e){this.slow=(Xl[this.boss.type]||Xl.anyone).ends;let t=this.boss.data.icon;this.burst(this.boss,t,22,this.boss.y+1.03),qd(this,this.boss),this.hitstop=.064,this.shake=.073}else this.ouch=.6}fell(e){e.downAt=this.time||1e-4,e.zones=[],e.wind=e.rush=e.change=0,e.preview=null,this.queued=this.queued.filter(s=>s.owner!==e),ni(this,1,1e3),e.type==="tal"&&tr(this,e,18,{y:2.6,tall:3.4,up:0,out:1.2,ttl:3.4}),e.type==="yariv"&&this.audio("snap",.8);let t=this.living;if(!t.length)return this.finish(!0);this.shots=this.shots.filter(s=>s.owner!==e),this.burst(e,e.data.icon,18,e.y+1),qd(this,e),this.audio("blam",.9,.8),this.shake=.06,this.hitstop=.05,this.boss===e&&(this.boss=t[0]);let i=t[0];i.enraged||(i.enraged=!0,i.takeOff=!0),this.pop(e.type.toUpperCase()+" IS OUT   \u2022   "+i.type.toUpperCase()+" IS COVERING",1.5)}hurt(e,t=!1,i=this.boss){if(this.result||i.ghost||i.downAt||this.arrival)return;e=xa(e);let s=di(e,i.hp);i.hp=Wt(0,i.hp-e),i.hit=.089,this.hit=.105,ni(this,s*.0052+(t?.1:0),s),this.tune.leech&&this.heal(s*this.tune.leech),this.streak++,this.streakTime=1.37,this.bestStreak=Wt(this.bestStreak,this.streak),!i.flinchLock&&(this.streak===1||t||e>=25||this.streak%4===0)&&(i.flinch=e>=30?.215:.123,i.flinchLock=.46,i.type==="amir"&&e>=25&&Ao(this,"hurt",14),i.type==="yariv"&&!i.heelLock&&i.hp&&L1(this,i,t||e>=25),i.type==="tal"&&(t||e>=25)&&tr(this,i,1,{y:1.1,up:3})),t&&(this.crit=.17),t||e>=30?(this.audio("clink",.24,t?1.58:1.08),this.shake=Wt(this.shake,.04),this.hitstop=Wt(this.hitstop,t?.031:.024)):this.rounds%2&&this.audio("clink",.12,1.17);let r=Xn(i,this.p),o=cs(i,r,.25),a=Ci(this.p.y+.865+Math.tan(this.p.pitch)*Ii(this.p,i),i.y+.37,i.y+1.5);if(this.fx.push({...o,y:a,life:.154,ttl:.154,star:!0,size:e>25?.74:.38,crit:t}),(this.gun||t||this.rounds%3===1||e>24)&&this.word(i,t?"\u2212"+e+"!":"\u2212"+e,e>=30?.94:.76),_g(this,i,o,a,e,t),!v1(this,i,e)){if(!i.hp)return this.fell(i);if(!i.enraged&&i.hp<=i.max*.5){if(i.enraged=!0,i.takeOff=!0,this.talk=0,i.type==="amir"&&Gr(this,"archive",!0),this.burst(i,i.data.icon,7),bg(this,i),this.story){this.cutIn=!0,this.popTime=0,this.audio("upgrade",.56,.85);return}this.audio("upgrade",.56,.85),this.pop(i.data.enrage.toUpperCase(),1.6),i.type==="yariv"&&!this.jesse&&this.as(i,()=>Pf(this))}O1(this,i,s,t)}}heal(e){if(this.result||this.hp<=0)return;this.hpBank=(this.hpBank||0)+e;let t=Eb(this.hpBank);t&&(this.hpBank-=t,this.hp=di(this.maxHP,this.hp+t))}continueFight(){!this.cutIn||this.result||(this.cutIn=!1,this.press=this.jumpBuffer=0,this.protection=Wt(.54,this.protection),this.data.id==="yariv"&&!this.jesse&&Pf(this))}perfect(){if(!(this.focus||this.result)){this.perfects++,this.focus=.49,this.dash=di(this.dash,.43),ni(this,.75,250),this.hitstop=.047,this.ammo=this.cap,this.reload=0;for(let e of this.living)e.exposed=Wt(e.exposed,1.02);Zd(this),this.audio("parry",.48),this.pop("PERFECT!   \u2022   FIRE NOW",.95)}}damage(e,t=!1,i=this.boss){if(!(this.protection>0||this.result)){if(this.shield||this.rush){this.parries++,this.pop("COUNTER!  +45 DAMAGE"),this.protection=.35,this.hurt(45*this.tune.power,!0),this.rush?this.perfect():this.audio("upgrade",.48,1.7);return}if(e=Wt(1,xa(e*this.tune.hurt)),this.hitsTaken++,Jg(this),this.enemyBearing=Xn(this.p,i),this.stinger=.49,this.hitScore=e,this.hitstop=.032,this.knockX=-Pn(this.enemyBearing)*2.34,this.knockZ=Fn(this.enemyBearing)*2.34,this.streak=0,this.ouch=.29,this.shake=.061,this.audio("hurt"),this.hp=Wt(0,this.hp-e),this.protection=.62,t&&(this.stuck=.77,this.pop("DETAINED  \u2022  KEEP FIRING")),!this.hp){if(this.tune.revive>0){this.tune.revive--,this.hp=xa(this.maxHP*.4),this.protection=1.9,this.stuck=0,this.shots=this.shots.filter(s=>s.back||s.reflected),this.audio("upgrade",.8,.7),this.shake=.09,this.fx.push({shock:!0,x:this.p.x,z:this.p.z,y:this.p.y,life:.365,ttl:.365}),this.pop("AUTO-REPLY   /   \u201CI AM OUT OF THE OFFICE\u201D",1.7);return}this.finish(!1)}}}ability(){if(this.result||this.shield||this.cutIn)return;if(this.charge<10){this.pop("Keep shooting to charge your shield");return}this.charge=0,this.shield=this.tune.shieldTime,this.stuck=0,this.audio("upgrade",.52,1.3);let e=this.shots.filter(t=>!t.disc&&!t.back);this.shots=this.shots.filter(t=>t.disc||t.back);for(let t of e)this.burst(t,null,3,t.y),t.mail&&this.director.cleared(t);if(e.length&&this.hurt(di(65,e.length*12)*this.tune.power,!0),!this.result){Zd(this,6291376,1.7),this.pop("REPLY ALL  \u2022  SHIELD UP");for(let t of this.shots)t.disc&&!t.reflected&&$f(this,t)}}refill(){!this.result&&!this.cutIn&&!this.reload&&this.ammo<this.cap&&(this.reload=this.tune.reload,this.audio("rack",.78,1.07))}swap(){this.equip((this.gun+1)%3)}equip(e){if(!(this.result||this.cutIn||e===this.gun)){if(this.tune.onlyPanini){this.pop("CARBS ONLY");return}this.swapAt=this.time,this.gun=e,this.fire=Wt(this.fire,.19),this.audio("toast",.48,1.3),this.pop(["CC-9000  \u2022  FULL AUTO","PANINI  \u2022  GET CLOSE","PDF-614  \u2022  LEAD THE TARGET"][e])}}onTarget(){return!!this.targetFoe()}targetFoe(){let{p:e}=this,t=vo(this),i=this.tune.size,s=null,r=1/0;for(let o of this.living){let a=Ii(e,o),c=e.y-o.y+Math.tan(e.pitch)*a;a>r||t&&t.range<a||tc(ah(Xn(e,o)-e.a))<nc((this.gun===1?.79:.49)*(o.small?.82:i),a)+.012&&c<(o.small?.24:.81+1.75*(i-1))&&c>-.85&&(s=o,r=a)}return s}look(e){this.p.a+=e.mx||0,this.p.pitch=Ci(this.p.pitch-(e.my||0),-1.27,1.17),e.mx=e.my=0}trigger(e){this.result||this.cutIn||(e&&this.look(e),this.introTime=0,this.press=.145,this.arrival||this.shoot())}shoot(){if(this.reload||this.fire||this.result||this.cutIn||this.hitstop)return;let{p:e,gun:t,tune:i}=this,s=Kf(this),r=nh(this),o=[1,3,8][t];if(this.ammo<di(o,this.cap))return this.refill();if(this.press=0,this.ammo=Wt(0,this.ammo-o),this.rounds++,this.shotAt=this.time,this.recoil=1,this.shake=[.014,.045,.06][t],this.fire=[.129,.445,.74][t]*(this.boost?.63:1)*i.rate,t===2&&!s&&!r){this.audio("toast",.9,.62),this.audio("rack",.5,.8);let d=Fn(e.pitch),m=15.5;this.rockets.push({x:e.x+Pn(e.a)*.45,y:e.y+.8+Math.sin(e.pitch)*.45,z:e.z-Fn(e.a)*.45,vx:Pn(e.a)*d*m,vy:Pn(e.pitch)*m,vz:-Fn(e.a)*d*m,age:0,spin:ya()*6}),this.ammo||this.refill();return}let a=this.streak%i.bolt===i.bolt-1;a&&(this.bolt=.276,this.audio("blam",.47,1.49));let{foes:c,hits:f,wall:h,popped:u}=W1(this,s||r,a);this.audio(t===1?"toast":"pew",t===1?.7:.39,.98+ya()*.075);for(let[d,m]of f){let l=d.solid?{...cs(e,e.a,Wt(0,(vo(this)?.range??1)-.04)),y:e.y+.865+Math.tan(e.pitch)*(vo(this)?.range??1)}:cs(d,Xn(d,e),d.r+.13);if(Ps(this,d,a?3:m,l),this.result)return}s?$f(this,s):r&&Lp(this,r);for(let[d,m]of u)if(d.hp-=a?3:m,d.flash=.09,d.hp<=0?ih(this,d):(this.audio("clink",.22,1.3),this.hit=.08),this.result)return;if(!s&&!r)for(let[d,{landed:m,high:l}]of c){let x=Ii(e,d),p=l>m/2,g=t===1?m*(x<3.05?8:x<4.6?6:5)*i.panini:9;d.exposed?g*=1.65:d.recover>.05&&(g*=1.32),g*=this.high?2:e.grounded?1:1.5;let v=xa(g*i.power*(p?1.4:1))+(a?xa(24*i.power):0);if(this.boss=d,this.hurt(v,p||a,d),this.result||this.cutIn)break;this.streak%i.bolt===i.bolt-1&&this.audio("clink",.38,1.72),a&&(this.burst(d,null,13,d.y+1.2,16283903),this.shake=.069,this.hitstop=.047,this.pop(i.bolt+" HITS   \u2022   POWER SHOT",.6)),this.power(o*.5)}!c.size&&!s&&!r&&!u.size&&(this.streak=0),h&&!c.size&&this.burst(h,null,3,h.y,t?16747048:4386559),this.ammo<o&&this.refill()}power(e){this.shield||this.charge>=10||this.result||(this.charge=di(10,this.charge+e*this.tune.charge),this.charge===10&&this.audio("upgrade",.28,1.4))}windup(){let{p:e,boss:t}=this,i=t.data,s=this.tune,r=Xn(t,e),o=t.cycle++,a=t.enraged,c=i.moves[o%4];if(this.voiced>this.time||(this.talk=0),t.delegate=null,t.route=null,t.preview=null,t.locked=!1,t.reserve?c=o%2?"sweep":"burst":t.type==="gal"&&o%8===5&&(c="soda"),t.type==="yariv"&&(c==="handover"||a&&o%2===0)){let u=Zi[(o+(a?2:0))%8];c=u.moves[0],t.delegate=u.id,this.pop(u.id.toUpperCase()+"  \u2022  DELEGATED",1.18)}if(c==="copy"){let u=Zi[(o*2+(a?3:0))%9];c=u.moves[(o>>1)%u.moves.length],c==="handover"&&(c="replyAll"),t.delegate=u.id,this.pop("TRAINED ON "+u.id.toUpperCase(),1.1)}if(t.move=c,t.label=Dg[c],t.wind=t.delay=((a?.87:1.12)+(t.type==="gal"&&!t.reserve?.19:0))*s.foeTime,t.reserve&&(t.wind=t.delay=(a?.78:1.01)*s.foeTime),t.aim=r,t.target={x:e.x,z:e.z,y:Ke(this.room,e.x,e.z,.29,e.y+.02)},t.speed=0,t.echo=null,t.strike=0,t.double&&(t.double=!1,t.wind=t.delay*=.8,this.pop("DOUBLE-BOOKED!",.6)),_p(c)){Y1(this),t.wind=t.delay*=s.foeTime,t.preview=mx[c]?.slice()||null;return}let f=(u,d,m)=>this.zones.push({y:t.target.y,x:Ci(u,-this.room.x,this.room.x),z:Ci(d,-this.room.z,this.room.z),r:m,id:c}),h=(u,d,m=0)=>this.zones.push({y:t.target.y,x:e.x+Fn(u)*m,z:e.z+Pn(u)*m,w:d,d:43,a:u,id:c});switch(c){case"stamp":case"sync":case"hatch":case"replyAll":if(f(e.x,e.z,c==="stamp"?1.86:1.5),a||c!=="stamp")for(let u of[-1,1]){let d=cs(e,r+(c==="replyAll"?1.57:.71)*u,2.52);f(d.x,d.z,1.04)}break;case"scan":case"carpet":case"clinch":case"upgrade":case"smash":h(r,c==="carpet"?2.52:1.53);break;case"cross":h(r,1.24),h(r+1.57,1.24);break;default:t.preview=mx[c]?.slice()||null}this.audio("rack",.43,a?1.56:1.34),this.audio("warn",.1,a?1.2:1),t.type==="amir"&&Ao(this,t.delegate?"copy":c,t.delegate?16:0)}ahead(e,t=5.4){let{p:i,room:s}=this,r=di(1.05,Ii(i,e)/t)*this.tune.lead*.6,o=Ci(i.x+Ci(this.pvx*r,-1.7,1.7),-s.x,s.x),a=Ci(i.z+Ci(this.pvz*r,-1.7,1.7),-s.z,s.z);return{x:o,z:a,y:Ke(s,i.x,i.z,.29,i.y+.02)}}track(e){if(!(e.zones.length||e.locked)){if(e.wind>e.delay*.3){let{p:t}=this;e.aim=Xn(e,t),e.target={x:t.x,z:t.z,y:Ke(this.room,t.x,t.z,.29,t.y+.02)};return}e.locked=!0,e.target=this.ahead(e),e.aim=Xn(e,e.target),this.audio("clink",.2,1.9)}}launch(e,t,i,s=3.55,r={}){let o=this.boss,a=e.y??o.y,c=o.target,f=c?Ii(c,e):0;s*=Ci(1+(f-5)*.068,1,1.72)*(r.wave?1.24:r.tracer?1.3:1.5),s*=this.tune.shotSpeed,r.swing&&(r.speed=s);let h={x:e.x,z:e.z,icon:i,vx:Pn(t)*s,vz:-Fn(t)*s,age:0,damage:13,bounce:0,...r,owner:o,closest:9,y:a+(r.y??.78),base:a,lift:(c?.y??0)-a,travel:Wt(.125,f/s+(r.tracer?0:.075))};return h.bounce+=this.tune.bounce,this.shots.push(h),h}lob(e,t,i,s={}){let r=this.boss,o=Ii(e,t),{room:a}=this,c=Ci(t.x,-a.x,a.x),f=Ci(t.z,-a.z,a.z),h=Ke(a,c,f);s.falls&&(e={x:c,z:f,y:4.6});let u=(e.y??r.y)+1.05;this.shots.push({lob:!0,x:e.x,z:e.z,y:u,sx:e.x,sz:e.z,sy:u,tx:c,tz:f,ty:h,icon:i,vx:0,vz:0,age:0,bounce:0,damage:15,r:1.12,closest:9,...s,owner:r,travel:(s.falls||Ci(.62+o*.052,.8,1.35))/this.tune.shotSpeed,apex:s.falls?(u-h)/4:1.5+o*.13})}ring(e,t=6.1){this.shots.push({ring:!0,x:e.x,z:e.z,y:Ke(this.room,e.x,e.z,0,(e.y||0)+.1),r:.7,speed:t*this.tune.shotSpeed,vx:0,vz:0,age:0,damage:14,closest:9,owner:this.boss}),this.audio("blam",.42,.7)}attack(){let{p:e,boss:t,zones:i}=this,s=t.move,r=t.aim,o=t.enraged,a=this.tune.foeTime;if(t.preview=null,_p(s)){Z1(this),this.tag(t);return}let c=this.hp,f=i.length?.14:di(1.42,Ii(t,t.target)/5+.14);t.reserve&&(f=.78),["clinch","smash","upgrade"].includes(s)&&(f=.51),this.later(f,()=>rr(this,s,this.hp<c)),t.anim=.77,t.strike=.23,t.recover=.61,t.cd=(o?1.52:1.87)-t.index*.022,t.route=null;let h=(l,x,p=.29,g=3.6,v={},S=0)=>{for(let _=0;_<l;_++)this.launch(t,t.aim+S+(_-(l-1)/2)*p,x,g,typeof v=="function"?v(_):{...v})},u=(l,x,p,g=!0)=>{p(0);for(let v=1;v<l;v++)this.later(x*v,()=>{g&&(t.target=this.ahead(t),t.aim=Xn(t,t.target)),p(v)})},d=(l,x,p)=>cs(t.target,r+l*2*No/x,p),m=!t.perch&&["clinch","upgrade","smash"].includes(s);if(m)t.path=i[0],t.rush=.49,t.drive=Ii(t.target,t)+.72,t.fromX=t.x,t.fromZ=t.z,t.recover=.98,t.cd=2.01;else if(i.length){for(let l of i)l.life=l.ttl=s==="stamp"?.8:.44,l.impact=!0,this.fx.push(l),l.r&&(this.burst(l,t.data.icon,8,.24),aa(this,l,di(1.7,l.r)));if(i.some(l=>Np(l,e))){let l=this.hp;this.damage(s==="stamp"?22:20,["scan","cross"].includes(s)),s==="stamp"&&this.hp<l&&(this.denied=.57,this.paperStamp=!1,this.hitstop=.05)}if(this.result||t.downAt)return}switch(this.zones=[],s==="stamp"?this.audio("royal",.94,.97):i.length?this.audio("blam",.62,m?.87:1.22):!t.reserve&&!["ruler","discs","return"].includes(s)&&this.audio("toast",.57,1.22),s){case"stamp":o&&(this.ring(t.target),h(2,"gag3",.95,2.96));break;case"saucers":for(let l of o?[-2,-1,0,1,2]:[-1,0,1])this.launch(t,r+l*.54,"gag3",3.41,{swing:-.64*l,bearing:r+l*.54});break;case"soda":t.recover=o?1.22:.98,u(o?6:4,.2,l=>{t.strike=.16,this.audio("bottle",.4,1.5+.08*l),this.lob(t,l%2?d(l,5,1.75):t.target,"s0",{puddle:!0})});break;case"ruler":case"discs":case"return":{let l=s==="return"?3:s==="discs"||o?2:1;t.recover=.62+(l-1)*.32,t.cd+=.28*(l-1),u(l,.34,x=>bp(this,x));break}case"horizon":t.recover=o?1.35:.95,u(o?3:2,.52,l=>{t.strike=.2,this.ring(t,5.7+l*.85)},!1),o&&this.later(.3,()=>bp(this,0));break;case"burst":case"sweep":{let l=s==="burst"?3:5;t.recover=l*.135+.38,t.cd+=.19;let x=cs(cs(t,r,.17),r-No/2,.54);u(l,.135,p=>{let g=cs(t.target,r+No/2,(p-(l-1)*.5)*(s==="burst"?.16:.62)*t.turn);t.muzzle=.078,this.launch(x,Xn(x,g),null,8.9,{tracer:!0,y:1.02,damage:12}),this.audio("pew",.27,1.33+.06*(p%2))},!1);break}case"bread":t.recover=1.02,u(o?4:3,.27,l=>{t.strike=.21,this.audio("blam",.36,1.25+.1*l),this.lob(t,l?d(l,3,1.5):t.target,"gag5",{crumbs:o?7:5,size:.78})});break;case"combo":t.recover=1.17,u(o?4:3,.32,l=>{t.strike=.22,this.audio("blam",.3,.95+.21*l);let x=cs(t,t.aim+No*.5,l%2?.4:-.4),p=l===(o?3:2);this.launch(x,Xn(x,t.target),11,4.16+l*.62,{damage:p?21:12,size:p?.95:.65})});break;case"hatch":for(let l of i)this.later(.41,()=>{this.audio("chirp",.15,1.4),this.chick(l)});this.launch(t,r,2,2.86,{hatch:.72});break;case"eggs":h(5,2,.39,3.26,{hatch:.82}),this.audio("chirp",.33,1.22);break;case"prompt":{let l=o?15:11;t.recover=l*.088+.35,u(l,.088,x=>{t.strike=.1,x%2===0&&this.audio("ping",.16,1.3+x*.05),this.launch(t,t.aim+Pn(x*.72)*.44*t.turn,"s2",4.35,{bounce:1,damage:9,size:.4})});break}case"scan":case"cross":this.audio("scan",.37),o&&this.later(.22,()=>h(3,5,.69,3.38,{freeze:!0}));break;case"papers":{let l={x:t.x+.37*Fn(r)+.18*Pn(r),z:t.z+.37*Pn(r)-.18*Fn(r),y:t.y},x=Xn(l,t.target),p=Wt(2,Ii(l,t.target)),g=o?[0,1,-1,2,-2]:[0,1,-1];t.recover=o?1.16:.94,u(g.length,.145,v=>{let S=g[v]*t.turn;t.strike=.12,this.audio("rack",.38,1.22+v*.135),v||this.audio("royal",.39,1.32),this.launch(l,x+nc(S*1.66,p),"certificate",o?4.05:3.57,{paper:!0,copy:S,y:.91,damage:15})},!1);break}case"steak":t.recover=.99,u(3,.3,l=>{this.audio("scan",.22,1+.18*l),t.strike=.22,h(3,l===2?"gag6":"s13",.44,3.94,x=>({freeze:x===1&&l===2}))});break;case"carpet":if(this.audio("bottle",.83),h(2,"gag4",1.19,3.27),o)for(let l of[-1,1])this.lob(t,cs(t.target,r+No/2,l*1.9),"gag4",{puddle:!0});break;case"cans":t.recover=o?1.62:1.24,this.audio("fizz",.9,.8),this.shake=Wt(this.shake,.03),u(o?12:8,.12,l=>{l%2===0&&(t.strike=.24,t.anim=.5),this.lob(t,l%3?d(l*3,8,1.15+l%3*.62):t.target,"can0",{falls:1.12,rolls:l%2===1,can:!0,damage:11,size:.52,r:.84})});break;case"fizz":this.audio("bottle",1.02,1.08),t.recover=1.16,u(6,.127,l=>{t.strike=.24,this.audio("bottle",.38,1.74-l*.12),h(2,"s1",.82,4.6-l*.12,{gold:!0,phase:l,bounce:1,damage:11,size:.5},t.turn*(l-2.5)*.207)},!1);break;case"serve":case"rally":{let l=s==="serve"?2:3;t.recover=.42*l+.24,u(l,.42,x=>{t.strike=.265,this.audio("ping",.54,1+x*.12),h(x===0?1:3,"ball",.6,4.94,{bounce:2,ball:!0,rally:o?2:1},x?.21*t.turn:0)});break}case"sync":h(5,"meeting",.54,3.75,l=>({bounce:1,hang:.3,wait:.44+.09*l,hp:1})),this.audio("call");break;case"replyAll":u(3,.31,l=>{this.audio("chirp",.2,1.08+.2*l),h(5,"envelope",.33,3.9,x=>x===2?{homing:1.25,until:1.25,hp:1}:{},.23*l*t.turn)},!1);break;case"fetch":t.recover=o?1.32:1.02,u(o?4:3,.3,l=>{t.strike=.21,this.audio("ping",.4,.9+.12*l),this.lob(t,l?d(l,3,1.35):t.target,"tennis",{skip:!0,damage:12,size:.4})});break;case"paperJam":{let x=o?22:11;t.recover=x*.075+.5,u(x,.075,p=>{let g=p>=11,v=(g?22-1.5-p:p)/10-.5;t.strike=.1,p%2===0&&this.audio("rack",.24,1.5+.03*p),this.launch(t,r+v*2.1*t.turn,"page",4,{damage:11,size:.5})},!1);break}case"tasks":{let l=o?4:3;t.recover=l*.42+.3,u(l,.42,x=>{if(t.strike=.24,t.anim=.5,this.audio("rack",.5,1.1+.12*x),this.audio("toast",.25,1.5),o&&x===3)return this.lob(t,t.target,"task6",{crumbs:6,crumb:"task1",size:.68,damage:16,r:1.2});h(3,"",.36,4.1,p=>({icon:"task"+(x*3+p)%6,size:.62,damage:12,task:!0,ball:p===1}))});break}case"hallucinate":{t.recover=o?1.2:.7,u(o?2:1,.5,l=>{let x=[[1,3,6],[0,3,4],[2,3,5]][(t.cycle+l)%3];h(7,"s14",.27,4.4,p=>({fake:!x.includes(p),damage:16,size:.72})),this.audio("orbit",.4,1.6)}),o&&this.later(.75,()=>this.ring(t));break}}t.cd=Wt(t.cd*a,t.recover+.32),this.tune.combo&&o&&t.cycle%3===0&&!m&&(t.cd=t.recover+.12,t.double=!0),this.tag(t)}tag(e){for(let t=0;t<this.tune.spam;t++)for(let i of[-1,1])this.launch(e,e.aim+i*(.9+.3*t),"s9",3,{homing:1.5,until:2.6,hp:1,damage:9,size:.62})}chick(e){this.result||this.launch(e,Xn(e,this.p),"s3",2.75,{homing:1.55,until:1.7,hp:1,y:.4,damage:10,size:.62,chick:!0})}think(e){let t=this.boss;if(this.director){this.director.step(e);return}if(t===this.sasson){S1(this,e);return}if(F1(this,t,e))return;if(t.takeOff&&t.summon>0){t.summon=Wt(0,t.summon-e),t.flight&&fp(this,e);return}t.takeOff&&(t.takeOff=!1,Hf(this,!0));let i=!t.flight&&!t.perch&&Qt(this.room,t,this.p)?.block.solid;if(t.obscured=i?(t.obscured||0)+e:0,!t.perch&&!t.flight&&!t.wind&&!t.rush&&!t.change&&!t.recover&&!this.queued.some(s=>s.owner===t)&&(Ii(this.p,t)>11.75||t.obscured>1.9)&&Hf(this,!1),t.flight){fp(this,e);return}if(!(t.perch&&t.move&&!t.wind&&!t.recover&&t.cd<.54&&!this.queued.some(s=>s.owner===t)&&(t.perch=!1,Hf(this,!1),t.flight))){if(t.wind>0){t.wind=Wt(0,t.wind-e),this.track(t),t.wind||this.attack();return}if(t.rush>0){Q1(this,e);return}if(t.change>0){this.uniform(t,e);return}if(t.type==="gal"&&t.cycle&&t.cycle%2===0&&t.switched!==t.cycle&&!t.recover){t.switched=t.cycle,t.change=1.26,t.cd=.54,t.speed=0,t.anim=0,t.route=null,this.talk=0,this.audio("call"),this.pop(t.reserve?"YARIV  \u2022  CAN YOU COVER?":"INCOMING CALL  \u2022  MILUIM",.72);return}if(t.cd-=e,t.cd<=0)if(this.living.some(s=>s!==t&&(s.wind>0||s.rush>0)))t.cd=.2;else{this.windup();return}t.perch||$1(this,e)}}uniform(e,t){let i=e.change;e.change=Wt(0,e.change-t),!(i<=.49||e.change>.49)&&(e.reserve=!e.reserve,e.week++,this.burst(e,null,21,.88,e.reserve?15986061:5308415),this.audio("rack",.92,e.reserve?.83:1.25),this.pop(e.reserve?"MILUIM  \u2022  CAMERA OFF, M16 ON":"BACK IN OFFICE  \u2022  847 UNREAD",1.15))}projectiles(e){cx(this,e),fx(this,e)}drop(e){for(let t of this.foes)t.downAt&&!t.ghost&&(t.y=Wt(Ke(this.room,t.x,t.z,0,t.y+.01),t.y-7.5*e))}step(e,t){let{p:i,boss:s}=this;if(this.cutIn)return;if(t.doJump&&(this.result||(this.jumpBuffer=.16),t.doJump=!1),this.introTime)if(t.mx||t.my||t.fire||t.x||t.y||t.turn||t.doDash||this.jumpBuffer||this.rounds)this.introTime=0;else{this.introTime=Wt(0,this.introTime-e);return}if(this.result||this.look(t),this.hitstop>0){this.hitstop=Wt(0,this.hitstop-e);return}this.focus&&!this.result&&(this.focus=Wt(0,this.focus-e),e*=.35+.65*(1-this.focus/.49)**2),this.result==="win"&&this.time-this.began-this.endTime<.17&&(e*=.3),this.time+=e,this.streakTime=Wt(0,this.streakTime-e),this.streakTime||(this.streak=0),Kg(this,e),this.tune.regen&&this.heal(this.tune.regen*e);for(let u of["protection","dash","fire","shield","stuck","sticky","whiff","ouch","popTime","hit","rush","impact","denied","talk","boost","crit","bolt","stinger","press"])this[u]=Wt(0,this[u]-e);for(let u of this.foes)B1(u,e),!u.downAt&&!u.ghost&&!this.arrival&&Ag(this,u,e);for(let u of this.foes)for(let d of["anim","recover","hit","exposed","muzzle","release","pulse","strike","flinch","flinchLock","heel","heelLock"])u[d]=Wt(0,u[d]-e);if(this.recoil*=Math.exp(-e*16),this.shake*=Math.exp(-e*11),this.fx=this.fx.filter(u=>u.wait>0?(u.wait-=e,!0):(u.ttl-=e,u.mote?hg(u,e):u.can?cg(this,u,e):u.vy!==void 0&&(u.y+=u.vy*e,u.x+=(u.vx||0)*e,u.z+=(u.vz||0)*e,u.word||(u.vy-=e*5)),u.ttl>0)),this.result){this.jesse&&np(this,e),this.drop(e),this.result==="win"&&!this.landed&&this.time-this.began-this.endTime>=(Xl[s.type]||Xl.anyone).lands&&(this.landed=!0,aa(this,s),this.audio("blam",.49,.69),this.shake=.048),(this.slow-=e)<=0&&!this.done&&(this.done=!0,this.events.finish(this.result==="win"));return}this.reload&&(this.reload=Wt(0,this.reload-e),this.reload||(this.ammo=this.cap));let r=Ci(t.x,-1,1),o=Ci(t.y,-1,1),a=i.x,c=i.z;i.a+=e*(t.turn||0)*2.5,h1(this,e),t.doDash&&!this.dash&&(this.dash=this.tune.dash,this.rush=.235,this.rammed=new Set,this.stuck=0,this.audio("dash"),this.dir=i.a+nc(r||(o?0:1),o)),t.doDash=!1,this.walk+=(di(1,ec(r,o))-this.walk)*di(1,e*11),this.bob+=e*7.65*this.walk,this.roll+=(-.029*r-this.roll)*e*10;let f=e*(this.stuck?.85:i.grounded?this.sticky?2.7:4.64:5.22)*this.tune.run/Wt(1,ec(r,o));if(this.rush?_o(this,i,e*(9.9+9.35*this.rush/.235)*Pn(this.dir),-e*(9.9+9.35*this.rush/.235)*Fn(this.dir)):_o(this,i,(Fn(i.a)*r+Pn(i.a)*o)*f,(Pn(i.a)*r-Fn(i.a)*o)*f),_o(this,i,e*this.knockX,e*this.knockZ),this.knockX*=Math.exp(-e*9),this.knockZ*=Math.exp(-e*9),G1(this)&&(this.result||this.cutIn))return;for(let u of this.living){let d=1.78-Ii(i,u);if(d<=0||tc(i.y-u.y)>=1.55)continue;if(this.rush&&this.tune.dashHit&&!this.rammed.has(u)&&(this.rammed.add(u),this.hurt(this.tune.dashHit*this.tune.power,!0,u),this.audio("blam",.5,1.1),this.result||this.cutIn))return;let m=Xn(u,i),l=di(d,e*7.6);_o(this,i,Pn(m)*l,-Fn(m)*l),Ii(i,u)<di(1.775,Ii({x:a,z:c},u))&&(i.x=a,i.z=c)}if(this.rush&&this.tune.vacuum)for(let u of this.shots)!u.back&&!u.disc&&!u.ring&&!u.gone&&u.mail!=="phish"&&ec(u.x-i.x,u.z-i.z)<this.tune.vacuum&&ih(this,u,!0);if(this.result||this.cutIn)return;u1(this,e),Lg(this,e),this.hazards=this.hazards.filter(u=>(i.grounded&&tc(i.y-u.y)<.3&&ec(i.x-u.x,i.z-u.z)<u.r&&(this.sticky=.12),(u.ttl-=e)>0)),j1(this,a,c,e);let h=[];this.queued=this.queued.filter(u=>(u.t-=e)>0||(h.push(u),!1));for(let u of h)if(!u.owner.downAt&&!this.cutIn&&u.fn(),this.result)return;if(this.drop(e),this.arrival){let u=!!(t.fire||this.press);if(I1(this,e,u),this.press=0,this.arrival||u)return}for(let u of this.foes)if(!u.downAt&&(this.as(u,()=>this.think(e)),this.result||this.cutIn))return;this.tune.fetch&&(this.fetchIn-=e)<=0&&this.living.length&&(this.fetchIn=this.tune.fetch,this.audio("jesse",.5,1.1),this.pop("FETCH!",.6),this.rockets.push({dog:!0,x:i.x+Fn(i.a)*.7,z:i.z+Pn(i.a)*.7,y:i.y,vx:0,vy:0,vz:0,age:0})),!this.hitstop&&((t.fire||this.press)&&this.shoot(),!this.result&&!this.cutIn&&!this.hitstop&&this.jesse&&np(this,e),!this.result&&!this.cutIn&&!this.hitstop&&this.projectiles(e))}};function va(n,e,t,i){n.save(),n.translate(e,t),n.scale(i,i),n.beginPath(),n.arc(0,0,.96,0,Math.PI*2),n.fillStyle="#ce115bc9",n.fill(),n.strokeStyle="#ffebfd",n.lineWidth=.065,n.stroke(),n.fillStyle="#fff";for(let s of[-1,1])n.beginPath(),n.ellipse(.2*s,-.45,.144,.215,.16*s,0,2*Math.PI),n.fill(),n.beginPath(),n.ellipse(.53*s,-.21,.136,.19,.53*s,0,2*Math.PI),n.fill();n.beginPath(),n.moveTo(0,-.12),n.bezierCurveTo(-.26,-.12,-.62,.36,-.44,.53),n.bezierCurveTo(-.31,.68,-.12,.53,0,.53),n.bezierCurveTo(.12,.53,.31,.68,.44,.53),n.bezierCurveTo(.62,.36,.26,-.12,0,-.12),n.fill(),n.restore()}var qx=0,mm=1,Yx=2;var Lc=1,Zx=2,tl=3,no=0,xi=1,cn=2,Xo=0,nl=1,mt=2,gm=3,xm=4,mu=5;var qo=100,Jx=101,Kx=102,$x=103,jx=104,Qx=200,gu=201,ey=202,ty=203,ym=204,zc=205,ny=206,iy=207,sy=208,ry=209,oy=210,ay=211,ly=212,cy=213,fy=214,Fh=0,Bh=1,Gh=2,Fa=3,Hh=4,Vh=5,Wh=6,Xh=7,Dc=0,hy=1,uy=2,Ys=0,vm=1,_m=2,bm=3,Sm=4,Mm=5,wm=6,Tm=7;var Am=300,br=301,io=302,Nc=303,kc=304,gr=1e3,Fs=1001,qh=1002,Bt=1003,xu=1004;var Em=1005;var bn=1006,dy=1007;var ms=1008;var Li=1009,Rm=1010,Cm=1011,il=1012,yu=1013,gs=1014,zi=1015,xs=1016,vu=1017,_u=1018,Yo=1020,Im=35902,Pm=35899,Lm=1021,zm=1022,ys=1023,Gs=1026,Zs=1027,Dm=1028,bu=1029,so=1030,Su=1031;var Mu=1033,Uc=33776,Oc=33777,Fc=33778,Bc=33779,wu=35840,Tu=35841,Au=35842,Eu=35843,Ru=36196,Cu=37492,Iu=37496,Pu=37488,Lu=37489,Gc=37490,zu=37491,Du=37808,Nu=37809,ku=37810,Uu=37811,Ou=37812,Fu=37813,Bu=37814,Gu=37815,Hu=37816,Vu=37817,Wu=37818,Xu=37819,qu=37820,Yu=37821,Zu=36492,Ju=36494,Ku=36495,$u=36283,ju=36284,Hc=36285,Qu=36286;var fc=2300,Yh=2301,kh=2302,am=2303,lm=2400,cm=2401,fm=2402;var py=3200;var Vc=0,my=1,Sr="",qn="srgb",hc="srgb-linear",uc="linear",Ft="srgb";var Uh=7680;var gy=519,xy=512,yy=513,vy=514,Nm=515,_y=516,by=517,km=518,Um=519,Om=35044,Fm=35048;var Bm="300 es",Qi=2e3,Ba=2001;function Rb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Cb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cb.Float16Array=Float16Array);function Ib(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sy(){let n=Ga("canvas");return n.style.display="block",n}var gx={},Ha=null;function dc(...n){let e="THREE."+n.shift();Ha?Ha("log",e,...n):console.log(e,...n)}function My(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rt(...n){n=My(n);let e="THREE."+n.shift();if(Ha)Ha("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function tt(...n){n=My(n);let e="THREE."+n.shift();if(Ha)Ha("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Bs(...n){let e=n.join(" ");e in gx||(gx[e]=!0,rt(...n))}function wy(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ty={[Fh]:Fh,[Gh]:Wh,[Hh]:Hh,[Fa]:Vh,[Bh]:Bh,[Wh]:Gh,[Xh]:Xh,[Vh]:Fa},Hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kp=Math.PI/180,Zh=180/Math.PI;function Zo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]+"-"+si[e&255]+si[e>>8&255]+"-"+si[e>>16&15|64]+si[e>>24&255]+"-"+si[t&63|128]+si[t>>8&255]+"-"+si[t>>16&255]+si[t>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function Pb(n,e){return(n%e+e)%e}function Up(n,e,t){return(1-t)*n+t*e}function ed(n){return Math.pow(2,Math.floor(Math.log2(n)))}function td(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ay(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=td(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ey(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=td(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vs=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],f=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],m=r[o+1],l=r[o+2],x=r[o+3];if(u!==x||c!==d||f!==m||h!==l){let p=c*d+f*m+h*l+u*x;p<0&&(d=-d,m=-m,l=-l,x=-x,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);g=Math.sin(g*v)/S,a=Math.sin(a*v)/S,c=c*g+d*a,f=f*g+m*a,h=h*g+l*a,u=u*g+x*a}else{c=c*g+d*a,f=f*g+m*a,h=h*g+l*a,u=u*g+x*a;let v=1/Math.sqrt(c*c+f*f+h*h+u*u);c*=v,f*=v,h*=v,u*=v}}e[t]=c,e[t+1]=f,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],f=i[s+2],h=i[s+3],u=r[o],d=r[o+1],m=r[o+2],l=r[o+3];return e[t]=a*l+h*u+c*m-f*d,e[t+1]=c*l+h*d+f*u-a*m,e[t+2]=f*l+h*m+a*d-c*u,e[t+3]=h*l-a*u-c*d-f*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,f=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),m=c(s/2),l=c(r/2);switch(o){case"XYZ":this._x=d*h*u+f*m*l,this._y=f*m*u-d*h*l,this._z=f*h*l+d*m*u,this._w=f*h*u-d*m*l;break;case"YXZ":this._x=d*h*u+f*m*l,this._y=f*m*u-d*h*l,this._z=f*h*l-d*m*u,this._w=f*h*u+d*m*l;break;case"ZXY":this._x=d*h*u-f*m*l,this._y=f*m*u+d*h*l,this._z=f*h*l+d*m*u,this._w=f*h*u-d*m*l;break;case"ZYX":this._x=d*h*u-f*m*l,this._y=f*m*u+d*h*l,this._z=f*h*l-d*m*u,this._w=f*h*u+d*m*l;break;case"YZX":this._x=d*h*u+f*m*l,this._y=f*m*u+d*h*l,this._z=f*h*l-d*m*u,this._w=f*h*u-d*m*l;break;case"XZY":this._x=d*h*u-f*m*l,this._y=f*m*u-d*h*l,this._z=f*h*l+d*m*u,this._w=f*h*u+d*m*l;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],f=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-f)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+f)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-f)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+f)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,f=t._z,h=t._w;return this._x=i*h+o*a+s*f-r*c,this._y=s*h+o*c+r*a-i*f,this._z=r*h+o*f+i*c-s*a,this._w=o*h-i*a-s*c-r*f,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let f=Math.acos(a),h=Math.sin(f);c=Math.sin(c*f)/h,t=Math.sin(t*f)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xx.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,f=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*f+o*u-a*h,this.y=i+c*h+a*f-r*u,this.z=s+c*u+r*h-o*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Op.copy(this).projectOnVector(e),this.sub(Op)}reflect(e){return this.sub(Op.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Op=new H,xx=new Vs,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,f)}set(e,t,i,s,r,o,a,c,f){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],f=i[1],h=i[4],u=i[7],d=i[2],m=i[5],l=i[8],x=s[0],p=s[3],g=s[6],v=s[1],S=s[4],_=s[7],A=s[2],M=s[5],y=s[8];return r[0]=o*x+a*v+c*A,r[3]=o*p+a*S+c*M,r[6]=o*g+a*_+c*y,r[1]=f*x+h*v+u*A,r[4]=f*p+h*S+u*M,r[7]=f*g+h*_+u*y,r[2]=d*x+m*v+l*A,r[5]=d*p+m*S+l*M,r[8]=d*g+m*_+l*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],f=e[7],h=e[8];return t*o*h-t*a*f-i*r*h+i*a*c+s*r*f-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],f=e[7],h=e[8],u=h*o-a*f,d=a*c-h*r,m=f*r-o*c,l=t*u+i*d+s*m;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/l;return e[0]=u*x,e[1]=(s*f-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(i*c-f*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),f=Math.sin(r);return this.set(i*c,i*f,-i*(c*o+f*a)+o+e,-s*f,s*c,-s*(-f*o+c*a)+a+t,0,0,1),this}scale(e,t){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fp.makeScale(e,t)),this}rotate(e){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fp.makeRotation(-e)),this}translate(e,t){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fp=new at,yx=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vx=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lb(){let n={enabled:!0,workingColorSpace:hc,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=Oa(s.r),s.g=Oa(s.g),s.b=Oa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sr?uc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hc]:{primaries:e,whitePoint:i,transfer:uc,toXYZ:yx,fromXYZ:vx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:yx,fromXYZ:vx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),n}var St=Lb();function mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Oa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _a,Jh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_a===void 0&&(_a=Ga("canvas")),_a.width=e.width,_a.height=e.height;let s=_a.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_a}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ga("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mr(t[i]/255)*255):t[i]=mr(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zb=0,Ho=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zb++}),this.uuid=Zo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bp(s[o].image)):r.push(Bp(s[o]))}else r=Bp(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Bp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var Db=0,Gp=new H,Yn=class n extends Hs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Fs,s=Fs,r=bn,o=ms,a=ys,c=Li,f=n.DEFAULT_ANISOTROPY,h=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=Zo(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gp).x}get height(){return this.source.getSize(Gp).y}get depth(){return this.source.getSize(Gp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Am)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case Fs:e.x=e.x<0?0:1;break;case qh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case Fs:e.y=e.y<0?0:1;break;case qh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Am;Yn.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Mt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,f=c[0],h=c[4],u=c[8],d=c[1],m=c[5],l=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(l-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(l+p)<.1&&Math.abs(f+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(f+1)/2,_=(m+1)/2,A=(g+1)/2,M=(h+d)/4,y=(u+x)/4,b=(l+p)/4;return S>_&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=y/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=y/r,s=b/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-l)*(p-l)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-l)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((f+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kh=class extends Hs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ho(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Kh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},pc=class extends Yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $h=class extends Yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var on=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,f,h,u,d,m,l,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,f,h,u,d,m,l,x,p)}set(e,t,i,s,r,o,a,c,f,h,u,d,m,l,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=f,g[6]=h,g[10]=u,g[14]=d,g[3]=m,g[7]=l,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ba.setFromMatrixColumn(e,0).length(),r=1/ba.setFromMatrixColumn(e,1).length(),o=1/ba.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),f=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*u,l=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=f,t[1]=m+l*f,t[5]=d-x*f,t[9]=-a*c,t[2]=x-d*f,t[6]=l+m*f,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,m=c*u,l=f*h,x=f*u;t[0]=d+x*a,t[4]=l*a-m,t[8]=o*f,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-l,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,m=c*u,l=f*h,x=f*u;t[0]=d-x*a,t[4]=-o*u,t[8]=l+m*a,t[1]=m+l*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*f,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,m=o*u,l=a*h,x=a*u;t[0]=c*h,t[4]=l*f-m,t[8]=d*f+x,t[1]=c*u,t[5]=x*f+d,t[9]=m*f-l,t[2]=-f,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*f,l=a*c,x=a*f;t[0]=c*h,t[4]=x-d*u,t[8]=l*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-f*h,t[6]=m*u+l,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,m=o*f,l=a*c,x=a*f;t[0]=c*h,t[4]=-u,t[8]=f*h,t[1]=d*u+x,t[5]=o*h,t[9]=m*u-l,t[2]=l*u-m,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nb,e,kb)}lookAt(e,t,i){let s=this.elements;return ki.subVectors(e,t),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),Xr.crossVectors(i,ki),Xr.lengthSq()===0&&(Math.abs(i.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),Xr.crossVectors(i,ki)),Xr.normalize(),lh.crossVectors(ki,Xr),s[0]=Xr.x,s[4]=lh.x,s[8]=ki.x,s[1]=Xr.y,s[5]=lh.y,s[9]=ki.y,s[2]=Xr.z,s[6]=lh.z,s[10]=ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],f=i[12],h=i[1],u=i[5],d=i[9],m=i[13],l=i[2],x=i[6],p=i[10],g=i[14],v=i[3],S=i[7],_=i[11],A=i[15],M=s[0],y=s[4],b=s[8],N=s[12],P=s[1],I=s[5],C=s[9],w=s[13],E=s[2],L=s[6],k=s[10],U=s[14],G=s[3],B=s[7],W=s[11],oe=s[15];return r[0]=o*M+a*P+c*E+f*G,r[4]=o*y+a*I+c*L+f*B,r[8]=o*b+a*C+c*k+f*W,r[12]=o*N+a*w+c*U+f*oe,r[1]=h*M+u*P+d*E+m*G,r[5]=h*y+u*I+d*L+m*B,r[9]=h*b+u*C+d*k+m*W,r[13]=h*N+u*w+d*U+m*oe,r[2]=l*M+x*P+p*E+g*G,r[6]=l*y+x*I+p*L+g*B,r[10]=l*b+x*C+p*k+g*W,r[14]=l*N+x*w+p*U+g*oe,r[3]=v*M+S*P+_*E+A*G,r[7]=v*y+S*I+_*L+A*B,r[11]=v*b+S*C+_*k+A*W,r[15]=v*N+S*w+_*U+A*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],f=e[13],h=e[2],u=e[6],d=e[10],m=e[14],l=e[3],x=e[7],p=e[11],g=e[15],v=c*m-f*d,S=a*m-f*u,_=a*d-c*u,A=o*m-f*h,M=o*d-c*h,y=o*u-a*h;return t*(x*v-p*S+g*_)-i*(l*v-p*A+g*M)+s*(l*S-x*A+g*y)-r*(l*_-x*M+p*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],f=e[6],h=e[10];return t*(o*h-a*f)-i*(r*h-a*c)+s*(r*f-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],f=e[7],h=e[8],u=e[9],d=e[10],m=e[11],l=e[12],x=e[13],p=e[14],g=e[15],v=t*a-i*o,S=t*c-s*o,_=t*f-r*o,A=i*c-s*a,M=i*f-r*a,y=s*f-r*c,b=h*x-u*l,N=h*p-d*l,P=h*g-m*l,I=u*p-d*x,C=u*g-m*x,w=d*g-m*p,E=v*w-S*C+_*I+A*P-M*N+y*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return e[0]=(a*w-c*C+f*I)*L,e[1]=(s*C-i*w-r*I)*L,e[2]=(x*y-p*M+g*A)*L,e[3]=(d*M-u*y-m*A)*L,e[4]=(c*P-o*w-f*N)*L,e[5]=(t*w-s*P+r*N)*L,e[6]=(p*_-l*y-g*S)*L,e[7]=(h*y-d*_+m*S)*L,e[8]=(o*C-a*P+f*b)*L,e[9]=(i*P-t*C-r*b)*L,e[10]=(l*M-x*_+g*v)*L,e[11]=(u*_-h*M-m*v)*L,e[12]=(a*N-o*I-c*b)*L,e[13]=(t*I-i*N+s*b)*L,e[14]=(x*S-l*A-p*v)*L,e[15]=(h*A-u*S+d*v)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,f=r*o,h=r*a;return this.set(f*o+i,f*a-s*c,f*c+s*a,0,f*a+s*c,h*a+i,h*c-s*o,0,f*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,f=r+r,h=o+o,u=a+a,d=r*f,m=r*h,l=r*u,x=o*h,p=o*u,g=a*u,v=c*f,S=c*h,_=c*u,A=i.x,M=i.y,y=i.z;return s[0]=(1-(x+g))*A,s[1]=(m+_)*A,s[2]=(l-S)*A,s[3]=0,s[4]=(m-_)*M,s[5]=(1-(d+g))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(l+S)*y,s[9]=(p-v)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=ba.set(s[0],s[1],s[2]).length(),a=ba.set(s[4],s[5],s[6]).length(),c=ba.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fs.copy(this);let f=1/o,h=1/a,u=1/c;return fs.elements[0]*=f,fs.elements[1]*=f,fs.elements[2]*=f,fs.elements[4]*=h,fs.elements[5]*=h,fs.elements[6]*=h,fs.elements[8]*=u,fs.elements[9]*=u,fs.elements[10]*=u,t.setFromRotationMatrix(fs),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Qi,c=!1){let f=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s),l,x;if(c)l=r/(o-r),x=o*r/(o-r);else if(a===Qi)l=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ba)l=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return f[0]=h,f[4]=0,f[8]=d,f[12]=0,f[1]=0,f[5]=u,f[9]=m,f[13]=0,f[2]=0,f[6]=0,f[10]=l,f[14]=x,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Qi,c=!1){let f=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),m=-(i+s)/(i-s),l,x;if(c)l=1/(o-r),x=o/(o-r);else if(a===Qi)l=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ba)l=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return f[0]=h,f[4]=0,f[8]=0,f[12]=d,f[1]=0,f[5]=u,f[9]=0,f[13]=m,f[2]=0,f[6]=0,f[10]=l,f[14]=x,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ba=new H,fs=new on,Nb=new H(0,0,0),kb=new H(1,1,1),Xr=new H,lh=new H,ki=new H,_x=new on,bx=new Vs,Ws=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],f=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,f),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,f),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _x.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_x,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bx.setFromEuler(this),this.setFromQuaternion(bx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ws.DEFAULT_ORDER="XYZ";var mc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ub=0,Sx=new H,Sa=new Vs,fr=new on,ch=new H,ic=new H,Ob=new H,Fb=new Vs,Mx=new H(1,0,0),wx=new H(0,1,0),Tx=new H(0,0,1),Ax={type:"added"},Bb={type:"removed"},Ma={type:"childadded",child:null},Hp={type:"childremoved",child:null},Vp=!0,Wp=!0,gi=class n extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=Zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Ws,i=new Vs,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new on},normalMatrix:{value:new at}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=Vp,this.matrixWorldAutoUpdate=Wp,this.matrixWorldNeedsUpdate=!1,this.layers=new mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sa.setFromAxisAngle(e,t),this.quaternion.multiply(Sa),this}rotateOnWorldAxis(e,t){return Sa.setFromAxisAngle(e,t),this.quaternion.premultiply(Sa),this}rotateX(e){return this.rotateOnAxis(Mx,e)}rotateY(e){return this.rotateOnAxis(wx,e)}rotateZ(e){return this.rotateOnAxis(Tx,e)}translateOnAxis(e,t){return Sx.copy(e).applyQuaternion(this.quaternion),this.position.add(Sx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mx,e)}translateY(e){return this.translateOnAxis(wx,e)}translateZ(e){return this.translateOnAxis(Tx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ch.copy(e):ch.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ic.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(ic,ch,this.up):fr.lookAt(ch,ic,this.up),this.quaternion.setFromRotationMatrix(fr),s&&(fr.extractRotation(s.matrixWorld),Sa.setFromRotationMatrix(fr),this.quaternion.premultiply(Sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ax),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bb),Hp.child=e,this.dispatchEvent(Hp),Hp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ax),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,e,Ob),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,Fb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let f=0,h=c.length;f<h;f++){let u=c[f];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,f=this.material.length;c<f;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),f=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),l=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),f.length>0&&(i.textures=f),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),l.length>0&&(i.nodes=l)}return i.object=s,i;function o(a){let c=[];for(let f in a){let h=a[f];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wp=e}};gi.DEFAULT_UP=new H(0,1,0);var ut=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gb={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),g=this._getHandJoint(f,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=f.joints["index-finger-tip"],u=f.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,l=.005;f.inputState.pinching&&d>m+l?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&d<=m-l&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gb)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ry={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Xp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=St.workingColorSpace){if(e=Pb(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Xp(o,r,e+1/3),this.g=Xp(o,r,e),this.b=Xp(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=qn){function i(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qn){let i=Ry[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return St.workingToColorSpace(ri.copy(this),e),Math.round(Mt(ri.r*255,0,255))*65536+Math.round(Mt(ri.g*255,0,255))*256+Math.round(Mt(ri.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(ri.copy(this),t);let i=ri.r,s=ri.g,r=ri.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,f,h=(a+o)/2;if(a===o)c=0,f=0;else{let u=o-a;switch(f=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=f,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(ri.copy(this),t),e.r=ri.r,e.g=ri.g,e.b=ri.b,e}getStyle(e=qn){St.workingToColorSpace(ri.copy(this),e);let t=ri.r,i=ri.g,s=ri.b;return e!==qn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(Uo),hs.s===0&&(hs.h=Uo.h),Uo.s===0&&(Uo.h=hs.h);let i=Up(hs.h,Uo.h,t),s=Up(hs.s,Uo.s,t),r=Up(hs.l,Uo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new $e;$e.NAMES=Ry;var Wa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xr=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ws,this.environmentIntensity=1,this.environmentRotation=new Ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},us=new H,hr=new H,qp=new H,ur=new H,wa=new H,Ta=new H,Ex=new H,Yp=new H,Zp=new H,Jp=new H,Kp=new Dt,$p=new Dt,jp=new Dt,Xa=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),us.subVectors(e,t),s.cross(us);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){us.subVectors(s,t),hr.subVectors(i,t),qp.subVectors(e,t);let o=us.dot(us),a=us.dot(hr),c=us.dot(qp),f=hr.dot(hr),h=hr.dot(qp),u=o*f-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(f*c-a*h)*d,l=(o*h-a*c)*d;return r.set(1-m-l,l,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,ur)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ur.x),c.addScaledVector(o,ur.y),c.addScaledVector(a,ur.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Kp.setScalar(0),$p.setScalar(0),jp.setScalar(0),Kp.fromBufferAttribute(e,t),$p.fromBufferAttribute(e,i),jp.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kp,r.x),o.addScaledVector($p,r.y),o.addScaledVector(jp,r.z),o}static isFrontFacing(e,t,i,s){return us.subVectors(i,t),hr.subVectors(e,t),us.cross(hr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return us.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),us.cross(hr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;wa.subVectors(s,i),Ta.subVectors(r,i),Yp.subVectors(e,i);let c=wa.dot(Yp),f=Ta.dot(Yp);if(c<=0&&f<=0)return t.copy(i);Zp.subVectors(e,s);let h=wa.dot(Zp),u=Ta.dot(Zp);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*f;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(i).addScaledVector(wa,o);Jp.subVectors(e,r);let m=wa.dot(Jp),l=Ta.dot(Jp);if(l>=0&&m<=l)return t.copy(r);let x=m*f-c*l;if(x<=0&&f>=0&&l<=0)return a=f/(f-l),t.copy(i).addScaledVector(Ta,a);let p=h*l-m*u;if(p<=0&&u-h>=0&&m-l>=0)return Ex.subVectors(r,s),a=(u-h)/(u-h+(m-l)),t.copy(s).addScaledVector(Ex,a);let g=1/(p+x+d);return o=x*g,a=d*g,t.copy(i).addScaledVector(wa,o).addScaledVector(Ta,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jr=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ds.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ds.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ds.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ds):ds.fromBufferAttribute(r,o),ds.applyMatrix4(e.matrixWorld),this.expandByPoint(ds);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fh.copy(i.boundingBox)),fh.applyMatrix4(e.matrixWorld),this.union(fh)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ds),ds.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sc),hh.subVectors(this.max,sc),Aa.subVectors(e.a,sc),Ea.subVectors(e.b,sc),Ra.subVectors(e.c,sc),!Qp(Hb,Aa,Ea,Ra,hh)))return!1;qr.subVectors(Ea,Aa),Yr.subVectors(Ra,Ea),Oo.subVectors(Aa,Ra);let t=[0,-qr.z,qr.y,0,-Yr.z,Yr.y,0,-Oo.z,Oo.y,qr.z,0,-qr.x,Yr.z,0,-Yr.x,Oo.z,0,-Oo.x,-qr.y,qr.x,0,-Yr.y,Yr.x,0,-Oo.y,Oo.x,0];return Qp(t,Aa,Ea,Ra,hh)?(uh.crossVectors(qr,Yr),t=[uh.x,uh.y,uh.z],Qp(t,Aa,Ea,Ra,hh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ds).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ds).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},dr=[new H,new H,new H,new H,new H,new H,new H,new H],ds=new H,fh=new Jr,Aa=new H,Ea=new H,Ra=new H,qr=new H,Yr=new H,Oo=new H,sc=new H,hh=new H,uh=new H,Fo=new H,Hb=[1,0,0,0,1,0,0,0,1];function Qp(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fo.fromArray(n,r);let a=s.x*Math.abs(Fo.x)+s.y*Math.abs(Fo.y)+s.z*Math.abs(Fo.z),c=e.dot(Fo),f=t.dot(Fo),h=i.dot(Fo);if(Math.max(-Math.max(c,f,h),Math.min(c,f,h))>a)return!1}return!0}var Tn=new H,dh=new Ye,Vb=0,un=class extends Hs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Om,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=e!==void 0?td(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dh.fromBufferAttribute(this,t),dh.applyMatrix3(e),this.setXY(t,dh.x,dh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ay(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ey(e,this.array)}};var qa=class extends un{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ya=class extends un{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Rt=class extends un{constructor(e,t,i){super(new Float32Array(e),t,i)}},Wb=new Jr,rc=new H,em=new H,Za=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Wb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rc.subVectors(e,this.center);let t=rc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(rc,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(em.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rc.copy(e.center).add(em)),this.expandByPoint(rc.copy(e.center).sub(em))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xb=0,ji=new on,tm=new gi,Ca=new H,Ui=new Jr,oc=new Jr,Us=new H,ph=new H,mh=new H,yn=class n extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xb++}),this.uuid=Zo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rb(e)?Ya:qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ji.makeRotationFromQuaternion(e),this.applyMatrix4(ji),this}rotateX(e){return ji.makeRotationX(e),this.applyMatrix4(ji),this}rotateY(e){return ji.makeRotationY(e),this.applyMatrix4(ji),this}rotateZ(e){return ji.makeRotationZ(e),this.applyMatrix4(ji),this}translate(e,t,i){return ji.makeTranslation(e,t,i),this.applyMatrix4(ji),this}scale(e,t,i){return ji.makeScale(e,t,i),this.applyMatrix4(ji),this}lookAt(e){return tm.lookAt(e),tm.updateMatrix(),this.applyMatrix4(tm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ca).negate(),this.translate(Ca.x,Ca.y,Ca.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ui.setFromBufferAttribute(r),this.morphTargetsRelative?(ph.addVectors(this.boundingBox.min,Ui.min),mh.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(ph),this.boundingBox.expandByPoint(mh)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Za);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];oc.setFromBufferAttribute(a),this.morphTargetsRelative?(ph.addVectors(Ui.min,oc.min),mh.addVectors(Ui.max,oc.max),Ui.expandByPoint(ph),Ui.expandByPoint(mh)):(Ui.expandByPoint(oc.min),Ui.expandByPoint(oc.max))}Ui.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Us.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Us));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let f=0,h=a.count;f<h;f++)Us.fromBufferAttribute(a,f),c&&(Ca.fromBufferAttribute(e,f),Us.add(Ca)),s=Math.max(s,i.distanceToSquared(Us))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],f=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new H,c[N]=new H;let h=new H,u=new H,d=new H,m=new Ye,l=new Ye,x=new Ye,p=new H,g=new H;function v(N,P,I){f[N]=f[P]=f[I]=1,h.fromBufferAttribute(i,N),u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,I),m.fromBufferAttribute(r,N),l.fromBufferAttribute(r,P),x.fromBufferAttribute(r,I),u.sub(h),d.sub(h),l.sub(m),x.sub(m);let C=1/(l.x*x.y-x.x*l.y);isFinite(C)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-l.y).multiplyScalar(C),g.copy(d).multiplyScalar(l.x).addScaledVector(u,-x.x).multiplyScalar(C),a[N].add(p),a[P].add(p),a[I].add(p),c[N].add(g),c[P].add(g),c[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,P=S.length;N<P;++N){let I=S[N],C=I.start,w=I.count;for(let E=C,L=Math.min(e.count,C+w);E<L;E+=3)v(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let _=new H,A=new H,M=new H,y=new H;function b(N){M.fromBufferAttribute(s,N),y.copy(M);let P=a[N];_.copy(P),_.sub(M.multiplyScalar(M.dot(P))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),A.crossVectors(y,P);let C=A.dot(c[N])<0?-1:1;o.setXYZW(N,_.x,_.y,_.z,C)}for(let N=0,P=i.count;N<P;++N)f[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,f=new H,h=new H,u=new H;if(e)for(let d=0,m=e.count;d<m;d+=3){let l=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,l),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,l),c.fromBufferAttribute(i,x),f.fromBufferAttribute(i,p),a.add(h),c.add(h),f.add(h),i.setXYZ(l,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,f.x,f.y,f.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Us.fromBufferAttribute(e,t),Us.normalize(),e.setXYZ(t,Us.x,Us.y,Us.z)}toNonIndexed(){function e(a,c){let f=a.array,h=a.itemSize,u=a.normalized,d=new f.constructor(c.length*h),m=0,l=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let g=0;g<h;g++)d[l++]=f[m++]}return new un(d,h,u)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],f=e(c,i);t.setAttribute(a,f)}let r=this.morphAttributes;for(let a in r){let c=[],f=r[a];for(let h=0,u=f.length;h<u;h++){let d=f[h],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let f=o[a];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let f in c)c[f]!==void 0&&(e[f]=c[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let f=i[c];e.data.attributes[c]=f.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let f=this.morphAttributes[c],h=[];for(let u=0,d=f.length;u<d;u++){let m=f[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let f in s){let h=s[f];this.setAttribute(f,h.clone(t))}let r=e.morphAttributes;for(let f in r){let h=[],u=r[f];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[f]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let f=0,h=o.length;f<h;f++){let u=o[f];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},gc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Om,this.updateRanges=[],this.version=0,this.uuid=Zo()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rx(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rx(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Rx(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Zo()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var pi=new H,Ja=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?td(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix4(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.applyNormalMatrix(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.transformDirection(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){dc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ay(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ey(e,this.data.array)}},nm=new H,qb=new H,Yb=new at,ps=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=nm.subVectors(i,t).cross(qb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(nm),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Yb.getNormalMatrix(e),s=this.coplanarPoint(nm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zb=0,Xs=class extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=Zo(),this.name="",this.type="Material",this.blending=nl,this.side=no,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ym,this.blendDst=zc,this.blendEquation=qo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uh,this.stencilZFail=Uh,this.stencilZPass=Uh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ps().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xt=class extends Xs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ia,ac=new H,Pa=new H,La=new H,za=new Ye,lc=new Ye,Cy=new on,gh=new H,cc=new H,xh=new H,Cx=new Ye,im=new Ye,Ix=new Ye,Zt=class extends gi{constructor(e=new Xt){if(super(),this.isSprite=!0,this.type="Sprite",Ia===void 0){Ia=new yn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gc(t,5);Ia.setIndex([0,1,2,0,2,3]),Ia.setAttribute("position",new Ja(i,3,0,!1)),Ia.setAttribute("uv",new Ja(i,2,3,!1))}this.geometry=Ia,this.material=e,this.center=new Ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pa.setFromMatrixScale(this.matrixWorld),Cy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),La.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pa.multiplyScalar(-La.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;yh(gh.set(-.5,-.5,0),La,o,Pa,s,r),yh(cc.set(.5,-.5,0),La,o,Pa,s,r),yh(xh.set(.5,.5,0),La,o,Pa,s,r),Cx.set(0,0),im.set(1,0),Ix.set(1,1);let a=e.ray.intersectTriangle(gh,cc,xh,!1,ac);if(a===null&&(yh(cc.set(-.5,.5,0),La,o,Pa,s,r),im.set(0,1),a=e.ray.intersectTriangle(gh,xh,cc,!1,ac),a===null))return;let c=e.ray.origin.distanceTo(ac);c<e.near||c>e.far||t.push({distance:c,point:ac.clone(),uv:Xa.getInterpolation(ac,gh,cc,xh,Cx,im,Ix,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function yh(n,e,t,i,s,r){za.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(lc.x=r*za.x-s*za.y,lc.y=s*za.x+r*za.y):lc.copy(za),n.copy(e),n.x+=lc.x,n.y+=lc.y,n.applyMatrix4(Cy)}var pr=new H,sm=new H,vh=new H,_h=new H,jh=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){sm.copy(e).add(t).multiplyScalar(.5),vh.copy(t).sub(e).normalize(),_h.copy(this.origin).sub(sm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(vh),a=_h.dot(this.direction),c=-_h.dot(vh),f=_h.lengthSq(),h=Math.abs(1-o*o),u,d,m,l;if(h>0)if(u=o*c-a,d=o*a-c,l=r*h,u>=0)if(d>=-l)if(d<=l){let x=1/h;u*=x,d*=x,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+f}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+f;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+f;else d<=-l?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+f):d<=l?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+f):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+f);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sm).addScaledVector(vh,d),m}intersectSphere(e,t){if(e.radius<0)return null;pr.subVectors(e.center,this.origin);let i=pr.dot(this.direction),s=pr.dot(pr)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,f=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return f>=0?(i=(e.min.x-d.x)*f,s=(e.max.x-d.x)*f):(i=(e.max.x-d.x)*f,s=(e.min.x-d.x)*f),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,f=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,m=e.z-o.z,l=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=i.x-o.x,v=i.y-o.y,S=i.z-o.z,_=Math.abs(c),A=Math.abs(f),M=Math.abs(h),y,b,N,P,I,C,w,E,L,k,U,G;if(_>=A&&_>=M?(N=c,C=u,L=l,G=g,c>=0?(y=f,b=h,P=d,I=m,w=x,E=p,k=v,U=S):(y=h,b=f,P=m,I=d,w=p,E=x,k=S,U=v)):A>=M?(N=f,C=d,L=x,G=v,f>=0?(y=h,b=c,P=m,I=u,w=p,E=l,k=S,U=g):(y=c,b=h,P=u,I=m,w=l,E=p,k=g,U=S)):(N=h,C=m,L=p,G=S,h>=0?(y=c,b=f,P=u,I=d,w=l,E=x,k=g,U=v):(y=f,b=c,P=d,I=u,w=x,E=l,k=v,U=g)),N===0)return null;let B=y/N,W=b/N,oe=1/N,ue=P-B*C,qe=I-W*C,$=w-B*L,pe=E-W*L,_e=k-B*G,Y=U-W*G,j=_e*pe-Y*$,Se=ue*Y-qe*_e,ke=$*qe-pe*ue;if(s){if(j<0||Se<0||ke<0)return null}else if((j<0||Se<0||ke<0)&&(j>0||Se>0||ke>0))return null;let K=j+Se+ke;if(K===0)return null;let fe=oe*(j*C+Se*L+ke*G);return(K>0?fe<0:fe>0)?null:this.at(fe/K,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class extends Xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ws,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Px=new on,Bo=new jh,bh=new Za,Lx=new H,Sh=new H,Mh=new H,wh=new H,zx=new H,Dx=new H,Nx=new H,Th=new Ye,Ah=new Ye,Eh=new Ye,rm=new Dt,Rh=new Dt,kx=new H,Ch=new H,je=class extends gi{constructor(e=new yn,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Rh.setScalar(0);for(let f=0,h=o.length;f<h;f++){let u=c[f];u!==0&&(rm.fromBufferAttribute(o[f],t),a?Rh.addScaledVector(rm,u):Rh.addScaledVector(rm.sub(i),u))}i.add(Rh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bh.copy(i.boundingSphere),bh.applyMatrix4(r),Bo.copy(e.ray).recast(e.near),!(bh.containsPoint(Bo.origin)===!1&&(Bo.intersectSphere(bh,Lx)===null||Bo.origin.distanceToSquared(Lx)>(e.far-e.near)**2))&&(Px.copy(r).invert(),Bo.copy(e.ray).applyMatrix4(Px),!(i.boundingBox!==null&&Bo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bo)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,f=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let l=0,x=d.length;l<x;l++){let p=d[l],g=o[p.materialIndex],v=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=v,A=S;_<A;_+=3){let M=a.getX(_),y=a.getX(_+1),b=a.getX(_+2);s=Ih(this,g,e,i,f,h,u,M,y,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=l,g=x;p<g;p+=3){let v=a.getX(p),S=a.getX(p+1),_=a.getX(p+2);s=Ih(this,o,e,i,f,h,u,v,S,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let l=0,x=d.length;l<x;l++){let p=d[l],g=o[p.materialIndex],v=Math.max(p.start,m.start),S=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let _=v,A=S;_<A;_+=3){let M=_,y=_+1,b=_+2;s=Ih(this,g,e,i,f,h,u,M,y,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=l,g=x;p<g;p+=3){let v=p,S=p+1,_=p+2;s=Ih(this,o,e,i,f,h,u,v,S,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Jb(n,e,t,i,s,r,o,a){let c;if(e.side===xi?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===no,a),c===null)return null;Ch.copy(a),Ch.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(Ch);return f<t.near||f>t.far?null:{distance:f,point:Ch.clone(),object:n}}function Ih(n,e,t,i,s,r,o,a,c,f){n.getVertexAttribute("position",a,Sh),n.getVertexAttribute("position",c,Mh),n.getVertexAttribute("position",f,wh);let h=Jb(n,e,t,i,Sh,Mh,wh,kx);if(h){let u=new H;Xa.getBarycoord(kx,Sh,Mh,wh,u),s&&(n.getVertexAttribute("uv",a,Th),n.getVertexAttribute("uv",c,Ah),n.getVertexAttribute("uv",f,Eh),h.uv=new Ye().addScaledVector(Th,u.x).addScaledVector(Ah,u.y).addScaledVector(Eh,u.z)),r&&(n.getVertexAttribute("uv1",a,Th),n.getVertexAttribute("uv1",c,Ah),n.getVertexAttribute("uv1",f,Eh),h.uv1=new Ye().addScaledVector(Th,u.x).addScaledVector(Ah,u.y).addScaledVector(Eh,u.z)),o&&(n.getVertexAttribute("normal",a,zx),n.getVertexAttribute("normal",c,Dx),n.getVertexAttribute("normal",f,Nx),h.normal=new H().addScaledVector(zx,u.x).addScaledVector(Dx,u.y).addScaledVector(Nx,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:f,normal:new H,materialIndex:0};Xa.getNormal(Sh,Mh,wh,d.normal),h.face=d,h.barycoord=u}return h}var Qh=class extends Yn{constructor(e=null,t=1,i=1,s,r,o,a,c,f=Bt,h=Bt,u,d){super(null,o,a,c,f,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ka=class extends un{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Go=new Za,Kb=new Ye(.5,.5),Ph=new H,Kr=class{constructor(e=new ps,t=new ps,i=new ps,s=new ps,r=new ps,o=new ps){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],f=r[3],h=r[4],u=r[5],d=r[6],m=r[7],l=r[8],x=r[9],p=r[10],g=r[11],v=r[12],S=r[13],_=r[14],A=r[15];if(s[0].setComponents(f-o,m-h,g-l,A-v).normalize(),s[1].setComponents(f+o,m+h,g+l,A+v).normalize(),s[2].setComponents(f+a,m+u,g+x,A+S).normalize(),s[3].setComponents(f-a,m-u,g-x,A-S).normalize(),i)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(f-c,m-d,g-p,A-_).normalize();else if(s[4].setComponents(f-c,m-d,g-p,A-_).normalize(),t===Qi)s[5].setComponents(f+c,m+d,g+p,A+_).normalize();else if(t===Ba)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Go.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Go.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Go)}intersectsSprite(e){Go.center.set(0,0,0);let t=Kb.distanceTo(e.center);return Go.radius=.7071067811865476+t,Go.applyMatrix4(e.matrixWorld),this.intersectsSphere(Go)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ph.x=s.normal.x>0?e.max.x:e.min.x,Ph.y=s.normal.y>0?e.max.y:e.min.y,Ph.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ph)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ux=new on,eu=class n{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ux.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Kr),i[s].setFromProjectionMatrix(Ux,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Kr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var xc=class extends Yn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Bt,this.minFilter=Bt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this}};var yc=class extends Yn{constructor(e=[],t=br,i,s,r,o,a,c,f,h){super(e,t,i,s,r,o,a,c,f,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yr=class extends Yn{constructor(e,t,i,s,r,o,a,c,f){super(e,t,i,s,r,o,a,c,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vr=class extends Yn{constructor(e,t,i=gs,s,r,o,a=Bt,c=Bt,f,h=Gs,u=1){if(h!==Gs&&h!==Zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vc=class extends vr{constructor(e,t=gs,i=br,s,r,o=Bt,a=Bt,c,f=Gs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,c,f),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_c=class extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ct=class n extends yn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],f=[],h=[],u=[],d=0,m=0;l("z","y","x",-1,-1,i,t,e,o,r,0),l("z","y","x",1,-1,i,t,-e,o,r,1),l("x","z","y",1,1,e,i,t,s,o,2),l("x","z","y",1,-1,e,i,-t,s,o,3),l("x","y","z",1,-1,e,t,i,s,r,4),l("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function l(x,p,g,v,S,_,A,M,y,b,N){let P=_/y,I=A/b,C=_/2,w=A/2,E=M/2,L=y+1,k=b+1,U=0,G=0,B=new H;for(let W=0;W<k;W++){let oe=W*I-w;for(let ue=0;ue<L;ue++){let qe=ue*P-C;B[x]=qe*v,B[p]=oe*S,B[g]=E,f.push(B.x,B.y,B.z),B[x]=0,B[p]=0,B[g]=M>0?1:-1,h.push(B.x,B.y,B.z),u.push(ue/y),u.push(1-W/b),U+=1}}for(let W=0;W<b;W++)for(let oe=0;oe<y;oe++){let ue=d+oe+L*W,qe=d+oe+L*(W+1),$=d+(oe+1)+L*(W+1),pe=d+(oe+1)+L*W;c.push(ue,qe,pe),c.push(qe,$,pe),G+=6}a.addGroup(m,G,N),m+=G,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qs=class n extends yn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],f=new H,h=new Ye;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let m=i+u/t*s;f.x=e*Math.cos(m),f.y=e*Math.sin(m),o.push(f.x,f.y,f.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gt=class n extends yn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let f=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],l=0,x=[],p=i/2,g=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(m,2));function v(){let _=new H,A=new H,M=0,y=(t-e)/i;for(let b=0;b<=r;b++){let N=[],P=b/r,I=P*(t-e)+e;for(let C=0;C<=s;C++){let w=C/s,E=w*c+a,L=Math.sin(E),k=Math.cos(E);A.x=I*L,A.y=-P*i+p,A.z=I*k,u.push(A.x,A.y,A.z),_.set(L,y,k).normalize(),d.push(_.x,_.y,_.z),m.push(w,1-P),N.push(l++)}x.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let P=x[N][b],I=x[N+1][b],C=x[N+1][b+1],w=x[N][b+1];(e>0||N!==0)&&(h.push(P,I,w),M+=3),(t>0||N!==r-1)&&(h.push(I,C,w),M+=3)}f.addGroup(g,M,0),g+=M}function S(_){let A=l,M=new Ye,y=new H,b=0,N=_===!0?e:t,P=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,p*P,0),d.push(0,P,0),m.push(.5,.5),l++;let I=l;for(let C=0;C<=s;C++){let E=C/s*c+a,L=Math.cos(E),k=Math.sin(E);y.x=N*k,y.y=p*P,y.z=N*L,u.push(y.x,y.y,y.z),d.push(0,P,0),M.x=L*.5+.5,M.y=k*.5*P+.5,m.push(M.x,M.y),l++}for(let C=0;C<s;C++){let w=A+C,E=I+C;_===!0?h.push(E,E+1,w):h.push(E+1,E,w),b+=3}f.addGroup(g,b,_===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$r=class n extends Gt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bc=class n extends yn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),f(i),h(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new H,_=new H,A=new H;for(let M=0;M<t.length;M+=3)m(t[M+0],S),m(t[M+1],_),m(t[M+2],A),c(S,_,A,v)}function c(v,S,_,A){let M=A+1,y=[];for(let b=0;b<=M;b++){y[b]=[];let N=v.clone().lerp(_,b/M),P=S.clone().lerp(_,b/M),I=M-b;for(let C=0;C<=I;C++)C===0&&b===M?y[b][C]=N:y[b][C]=N.clone().lerp(P,C/I)}for(let b=0;b<M;b++)for(let N=0;N<2*(M-b)-1;N++){let P=Math.floor(N/2);N%2===0?(d(y[b][P+1]),d(y[b+1][P]),d(y[b][P])):(d(y[b][P+1]),d(y[b+1][P+1]),d(y[b+1][P]))}}function f(v){let S=new H;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(v),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let v=new H;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let _=p(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;o.push(_,1-A)}l(),u()}function u(){for(let v=0;v<o.length;v+=6){let S=o[v+0],_=o[v+2],A=o[v+4],M=Math.max(S,_,A),y=Math.min(S,_,A);M>.9&&y<.1&&(S<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function m(v,S){let _=v*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function l(){let v=new H,S=new H,_=new H,A=new H,M=new Ye,y=new Ye,b=new Ye;for(let N=0,P=0;N<r.length;N+=9,P+=6){v.set(r[N+0],r[N+1],r[N+2]),S.set(r[N+3],r[N+4],r[N+5]),_.set(r[N+6],r[N+7],r[N+8]),M.set(o[P+0],o[P+1]),y.set(o[P+2],o[P+3]),b.set(o[P+4],o[P+5]),A.copy(v).add(S).add(_).divideScalar(3);let I=p(A);x(M,P+0,v,I),x(y,P+2,S,I),x(b,P+4,_,I)}}function x(v,S,_,A){A<0&&v.x===1&&(o[S]=v.x-1),_.x===0&&_.z===0&&(o[S]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Sc=class n extends bc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var $a=class n extends bc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},wt=class n extends yn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),f=a+1,h=c+1,u=e/a,d=t/c,m=[],l=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*d-o;for(let S=0;S<f;S++){let _=S*u-r;l.push(_,-v,0),x.push(0,0,1),p.push(S/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let S=v+f*g,_=v+f*(g+1),A=v+1+f*(g+1),M=v+1+f*g;m.push(S,_,M),m.push(_,A,M)}this.setIndex(m),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Mc=class n extends yn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],f=[],h=[],u=e,d=(t-e)/s,m=new H,l=new Ye;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let g=r+p/i*o;m.x=u*Math.cos(g),m.y=u*Math.sin(g),c.push(m.x,m.y,m.z),f.push(0,0,1),l.x=(m.x/t+1)/2,l.y=(m.y/t+1)/2,h.push(l.x,l.y)}u+=d}for(let x=0;x<s;x++){let p=x*(i+1);for(let g=0;g<i;g++){let v=g+p,S=v,_=v+i+1,A=v+i+2,M=v+1;a.push(S,_,M),a.push(_,A,M)}}this.setIndex(a),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var wc=class n extends yn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),f=0,h=[],u=new H,d=new H,m=[],l=[],x=[],p=[];for(let g=0;g<=i;g++){let v=[],S=g/i,_=o+S*a,A=e*Math.cos(_),M=Math.sqrt(e*e-A*A),y=0;g===0&&o===0?y=.5/t:g===i&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let N=b/t,P=s+N*r;u.x=-M*Math.cos(P),u.y=A,u.z=M*Math.sin(P),l.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(N+y,1-S),v.push(f++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let S=h[g][v+1],_=h[g][v],A=h[g+1][v],M=h[g+1][v+1];(g!==0||o>0)&&m.push(S,_,M),(g!==i-1||c<Math.PI)&&m.push(_,A,M)}this.setIndex(m),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var es=class n extends yn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],f=[],h=[],u=[],d=new H,m=new H,l=new H;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let g=0;g<=s;g++){let v=g/s*r;m.x=(e+t*Math.cos(p))*Math.cos(v),m.y=(e+t*Math.cos(p))*Math.sin(v),m.z=t*Math.sin(p),f.push(m.x,m.y,m.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),l.subVectors(m,d).normalize(),h.push(l.x,l.y,l.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,S=(s+1)*(x-1)+p,_=(s+1)*x+p;c.push(g,v,_),c.push(v,S,_)}this.setIndex(c),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Jo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ox(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ox(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function oi(n){let e={};for(let t=0;t<n.length;t++){let i=Jo(n[t]);for(let s in i)e[s]=i[s]}return e}function Ox(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $b(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Iy={clone:Jo,merge:oi},jb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends Xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jb,this.fragmentShader=Qb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jo(e.uniforms),this.uniformsGroups=$b(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new at().fromArray(s.value);break;case"m4":this.uniforms[i].value=new on().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tu=class extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Tc=class extends Xs{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ws,this.combine=Dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ac=class extends Xs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ws,this.combine=Dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nu=class extends Xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=py,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},iu=class extends Xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Da(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Lh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var jr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},su=class extends jr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lm,endingEnd:lm}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cm:r=e,a=2*t-i;break;case fm:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case cm:o=e,c=2*i-t;break;case fm:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let f=(i-t)*.5,h=this.valueSize;this._weightPrev=f/(t-a),this._weightNext=f/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,f=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,l=(i-t)/(s-t),x=l*l,p=x*l,g=-d*p+2*d*x-d*l,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*l+1,S=(-1-m)*p+(1.5+m)*x+.5*l,_=m*p-m*x;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+v*o[f+A]+S*o[c+A]+_*o[u+A];return r}},ru=class extends jr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,f=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[f+d]*u+o[c+d]*h;return r}},ou=class extends jr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},au=class extends jr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,f=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let l=(i-t)/(s-t),x=1-l;for(let p=0;p!==a;++p)r[p]=o[f+p]*x+o[c+p]*l;return r}let d=a*2,m=e-1;for(let l=0;l!==a;++l){let x=o[f+l],p=o[c+l],g=m*d+l*2,v=u[g],S=u[g+1],_=e*d+l*2,A=h[_],M=h[_+1],y=tS(i,t,v,A,s);r[l]=Py(y,x,S,M,p)}return r}};function Py(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function eS(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function tS(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Py(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=eS(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Oi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Lh(e.settings)&&(i.settings={inTangents:Da(e.settings.inTangents,Array),outTangents:Da(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new au(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fc:t=this.InterpolantFactoryMethodDiscrete;break;case Yh:t=this.InterpolantFactoryMethodLinear;break;case kh:t=this.InterpolantFactoryMethodSmooth;break;case am:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return rt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fc;case this.InterpolantFactoryMethodLinear:return Yh;case this.InterpolantFactoryMethodSmooth:return kh;case this.InterpolantFactoryMethodBezier:return am}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Lh(this.settings)&&(Fx(this.settings.inTangents,e),Fx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Lh(this.settings)&&(Bx(this.settings.inTangents,e),Bx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){tt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ib(s))for(let a=0,c=s.length;a!==c;++a){let f=s[a];if(isNaN(f)){tt("KeyframeTrack: Value is not a valid number.",this,a,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kh,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,f=e[a],h=e[a+1];if(f!==h&&(a!==1||f!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,m=u+i;for(let l=0;l!==i;++l){let x=t[u+l];if(x!==t[d+l]||x!==t[m+l]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,f=0;f!==i;++f)t[c+f]=t[a+f];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Bx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Yh;var Qr=class extends Oi{constructor(e,t,i){super(e,t,i)}};Qr.prototype.ValueTypeName="bool";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=fc;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends Oi{constructor(e,t,i,s){super(e,t,i,s)}};lu.prototype.ValueTypeName="color";var cu=class extends Oi{constructor(e,t,i,s){super(e,t,i,s)}};cu.prototype.ValueTypeName="number";var fu=class extends jr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),f=e*a;for(let h=f+a;f!==h;f+=4)Vs.slerpFlat(r,0,o,f-a,o,f,c);return r}},Ec=class extends Oi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new fu(this.times,this.values,this.getValueSize(),e)}};Ec.prototype.ValueTypeName="quaternion";Ec.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends Oi{constructor(e,t,i){super(e,t,i)}};eo.prototype.ValueTypeName="string";eo.prototype.ValueBufferType=Array;eo.prototype.DefaultInterpolation=fc;eo.prototype.InterpolantFactoryMethodLinear=void 0;eo.prototype.InterpolantFactoryMethodSmooth=void 0;var hu=class extends Oi{constructor(e,t,i,s){super(e,t,i,s)}};hu.prototype.ValueTypeName="vector";var Oh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Gx(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Gx(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Gx(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var uu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return f.push(h,u),this},this.removeHandler=function(h){let u=f.indexOf(h);return u!==-1&&f.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=f.length;u<d;u+=2){let m=f[u],l=f[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return l}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ly=new uu,ja=class{constructor(e){this.manager=e!==void 0?e:Ly,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var Na=new WeakMap,du=class extends ja{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oh.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Na.get(o);u===void 0&&(u=[],Na.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Ga("img");function c(){h(),t&&t(this);let u=Na.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onLoad&&m.onLoad(this)}Na.delete(this),r.manager.itemEnd(e)}function f(u){h(),s&&s(u),Oh.remove(`image:${e}`);let d=Na.get(this)||[];for(let m=0;m<d.length;m++){let l=d[m];l.onError&&l.onError(u)}Na.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",f,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Oh.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Rc=class extends ja{constructor(e){super(e)}load(e,t,i,s){let r=new Yn,o=new du(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Qa=class extends gi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vo=class extends Qa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},om=new on,Hx=new H,Vx=new H,Cc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hx.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hx),Vx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){om.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(om,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,f=s?s.y/r.y:0;e.coordinateSystem===Ba||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+f,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+f,0,0,.5,.5,0,0,0,1),t.multiply(om)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zh=new H,Dh=new Vs,Os=new H,Wo=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zh,Dh,Os),Os.x===1&&Os.y===1&&Os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zh,Dh,Os.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(zh,Dh,Os),Os.x===1&&Os.y===1&&Os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zh,Dh,Os.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zr=new H,Wx=new Ye,Xx=new Ye,Bn=class extends Wo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zh*2*Math.atan(Math.tan(kp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zr.x,Zr.y).multiplyScalar(-e/Zr.z),Zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zr.x,Zr.y).multiplyScalar(-e/Zr.z)}getViewSize(e,t){return this.getViewBounds(e,Wx,Xx),t.subVectors(Xx,Wx)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kp*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,f=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/f,s*=o.width/c,i*=o.height/f}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var hm=class extends Cc{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0}},_r=class extends Qa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new hm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ic=class extends Wo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,o=r+f*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},um=class extends Cc{constructor(){super(new Ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},to=class extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new um}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Pc=class extends yn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ka=-90,Ua=1,el=class extends gi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(ka,Ua,e,t);s.layers=this.layers,this.add(s);let r=new Bn(ka,Ua,e,t);r.layers=this.layers,this.add(r);let o=new Bn(ka,Ua,e,t);o.layers=this.layers,this.add(o);let a=new Bn(ka,Ua,e,t);a.layers=this.layers,this.add(a);let c=new Bn(ka,Ua,e,t);c.layers=this.layers,this.add(c);let f=new Bn(ka,Ua,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let f of t)this.remove(f);if(e===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,f,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=l,i.texture.needsPMREMUpdate=!0}},pu=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hm="\\[\\]\\.:\\/",nS=new RegExp("["+Hm+"]","g"),Vm="[^"+Hm+"]",iS="[^"+Hm.replace("\\.","")+"]",sS=/((?:WC+[\/:])*)/.source.replace("WC",Vm),rS=/(WCOD+)?/.source.replace("WCOD",iS),oS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vm),aS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vm),lS=new RegExp("^"+sS+rS+oS+aS+"$"),cS=["material","materials","bones","map"],Nh=["__proto__","constructor","prototype"],dm=class{constructor(e,t,i){let s=i||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},rn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nS,"")}static parseTrackName(e){let t=lS.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nh.includes(i)||Nh.includes(t.objectIndex)||Nh.includes(s)||Nh.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let f=t.objectIndex;switch(i){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===f){f=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(f!==void 0){if(e[f]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let o=e[s];if(o===void 0){let f=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=dm;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O5=new Float32Array(1);var pm=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Wm(n,e,t,i){let s=fS(i);switch(t){case Lm:return n*e;case Dm:return n*e/s.components*s.byteLength;case bu:return n*e/s.components*s.byteLength;case so:return n*e*2/s.components*s.byteLength;case Su:return n*e*2/s.components*s.byteLength;case zm:return n*e*3/s.components*s.byteLength;case ys:return n*e*4/s.components*s.byteLength;case Mu:return n*e*4/s.components*s.byteLength;case Uc:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tu:case Eu:return Math.max(n,16)*Math.max(e,8)/4;case wu:case Au:return Math.max(n,8)*Math.max(e,8)/2;case Ru:case Cu:case Pu:case Lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Iu:case Gc:case zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ku:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case qu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zu:case Ju:case Ku:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $u:case ju:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Hc:case Qu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fS(n){switch(n){case Li:case Rm:return{byteLength:1,components:1};case il:case Cm:case xs:return{byteLength:2,components:1};case vu:case _u:return{byteLength:2,components:4};case gs:case yu:case zi:return{byteLength:4,components:1};case Im:case Pm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ev(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function gS(n){let e=new WeakMap;function t(c,f){let h=c.array,u=c.usage,d=h.byteLength,m=n.createBuffer();n.bindBuffer(f,m),n.bufferData(f,h,u),c.onUploadCallback();let l;if(h instanceof Float32Array)l=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)l=n.HALF_FLOAT;else if(h instanceof Uint16Array)l=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=n.SHORT;else if(h instanceof Uint32Array)l=n.UNSIGNED_INT;else if(h instanceof Int32Array)l=n.INT;else if(h instanceof Int8Array)l=n.BYTE;else if(h instanceof Uint8Array)l=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,f,h){let u=f.array,d=f.updateRanges;if(n.bindBuffer(h,c),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let l=1;l<d.length;l++){let x=d[m],p=d[l];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,d[m]=p)}d.length=m+1;for(let l=0,x=d.length;l<x;l++){let p=d[l];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(c,f){return c.start-f.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let f=e.get(c);f&&(n.deleteBuffer(f.buffer),e.delete(c))}function a(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,f));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,f),h.version=c.version}}return{get:r,remove:o,update:a}}var xS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yS=`#ifdef USE_ALPHAHASH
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
#endif`,vS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_S=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,SS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,MS=`#ifdef USE_AOMAP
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
#endif`,wS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TS=`#ifdef USE_BATCHING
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
#endif`,AS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ES=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,CS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,IS=`#ifdef USE_IRIDESCENCE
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
#endif`,PS=`#ifdef USE_BUMPMAP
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
#endif`,LS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,US=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,OS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,FS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,BS=`#define PI 3.141592653589793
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
} // validated`,GS=`vec3 transformedNormal = objectNormal;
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
#endif`,HS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,WS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qS="gl_FragColor = linearToOutputTexel( gl_FragColor );",YS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ZS=`#ifdef USE_ENVMAP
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
#endif`,JS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,KS=`#ifdef USE_ENVMAP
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
#endif`,$S=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jS=`#ifdef USE_ENVMAP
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
#endif`,QS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iM=`#ifdef USE_GRADIENTMAP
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
}`,sM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lM=`#ifdef USE_ANISOTROPY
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
#endif`,cM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dM=`PhysicalMaterial material;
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
#endif`,pM=`uniform sampler2D dfgLUT;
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
}`,mM=`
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
#endif`,gM=`#if defined( RE_IndirectDiffuse )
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
#endif`,xM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_M=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,MM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AM=`#if defined( USE_POINTS_UV )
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
#endif`,EM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IM=`#if defined( USE_MORPHCOLORS )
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
#endif`,PM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LM=`#ifdef USE_MORPHTARGETS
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
#endif`,zM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,FM=`#ifdef USE_NORMALMAP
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
#endif`,BM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,GM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,HM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,WM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ZM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,KM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$M=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t3=`float getShadowMask() {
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
}`,n3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i3=`#ifdef USE_SKINNING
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
#endif`,s3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r3=`#ifdef USE_SKINNING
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
#endif`,o3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f3=`#ifdef USE_TRANSMISSION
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
#endif`,h3=`#ifdef USE_TRANSMISSION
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
#endif`,u3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x3=`uniform sampler2D t2D;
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
}`,y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v3=`uniform float backgroundBlurriness;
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
}`,_3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S3=`#include <common>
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
}`,M3=`#if DEPTH_PACKING == 3200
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
}`,w3=`#define DISTANCE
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
}`,T3=`#define DISTANCE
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
}`,A3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R3=`uniform float scale;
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
}`,C3=`uniform vec3 diffuse;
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
}`,I3=`#include <common>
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
}`,P3=`uniform vec3 diffuse;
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
}`,L3=`#define LAMBERT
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
}`,z3=`#define LAMBERT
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
}`,D3=`#define MATCAP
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
}`,N3=`#define MATCAP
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
}`,k3=`#define NORMAL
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
}`,U3=`#define NORMAL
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
}`,O3=`#define PHONG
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
}`,F3=`#define PHONG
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
}`,B3=`#define STANDARD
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
}`,G3=`#define STANDARD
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
}`,H3=`#define TOON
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
}`,V3=`#define TOON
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
}`,W3=`uniform float size;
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
}`,X3=`uniform vec3 diffuse;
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
}`,q3=`#include <common>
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
}`,Y3=`uniform vec3 color;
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
}`,Z3=`uniform float rotation;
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
}`,J3=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:xS,alphahash_pars_fragment:yS,alphamap_fragment:vS,alphamap_pars_fragment:_S,alphatest_fragment:bS,alphatest_pars_fragment:SS,aomap_fragment:MS,aomap_pars_fragment:wS,batching_pars_vertex:TS,batching_vertex:AS,begin_vertex:ES,beginnormal_vertex:RS,bsdfs:CS,iridescence_fragment:IS,bumpmap_pars_fragment:PS,clipping_planes_fragment:LS,clipping_planes_pars_fragment:zS,clipping_planes_pars_vertex:DS,clipping_planes_vertex:NS,color_fragment:kS,color_pars_fragment:US,color_pars_vertex:OS,color_vertex:FS,common:BS,defaultnormal_vertex:GS,displacementmap_pars_vertex:HS,displacementmap_vertex:VS,emissivemap_fragment:WS,emissivemap_pars_fragment:XS,colorspace_fragment:qS,colorspace_pars_fragment:YS,envmap_fragment:ZS,envmap_common_pars_fragment:JS,envmap_pars_fragment:KS,envmap_pars_vertex:$S,envmap_physical_pars_fragment:lM,envmap_vertex:jS,fog_vertex:QS,fog_pars_vertex:eM,fog_fragment:tM,fog_pars_fragment:nM,gradientmap_pars_fragment:iM,lightmap_pars_fragment:sM,lights_lambert_fragment:rM,lights_lambert_pars_fragment:oM,lights_pars_begin:aM,lights_toon_fragment:cM,lights_toon_pars_fragment:fM,lights_phong_fragment:hM,lights_phong_pars_fragment:uM,lights_physical_fragment:dM,lights_physical_pars_fragment:pM,lights_fragment_begin:mM,lights_fragment_maps:gM,lights_fragment_end:xM,lightprobes_pars_fragment:yM,logdepthbuf_fragment:vM,logdepthbuf_pars_fragment:_M,logdepthbuf_pars_vertex:bM,logdepthbuf_vertex:SM,map_fragment:MM,map_pars_fragment:wM,map_particle_fragment:TM,map_particle_pars_fragment:AM,metalnessmap_fragment:EM,metalnessmap_pars_fragment:RM,morphinstance_vertex:CM,morphcolor_vertex:IM,morphnormal_vertex:PM,morphtarget_pars_vertex:LM,morphtarget_vertex:zM,normal_fragment_begin:DM,normal_fragment_maps:NM,normal_pars_fragment:kM,normal_pars_vertex:UM,normal_vertex:OM,normalmap_pars_fragment:FM,clearcoat_normal_fragment_begin:BM,clearcoat_normal_fragment_maps:GM,clearcoat_pars_fragment:HM,iridescence_pars_fragment:VM,opaque_fragment:WM,packing:XM,premultiplied_alpha_fragment:qM,project_vertex:YM,dithering_fragment:ZM,dithering_pars_fragment:JM,roughnessmap_fragment:KM,roughnessmap_pars_fragment:$M,shadowmap_pars_fragment:jM,shadowmap_pars_vertex:QM,shadowmap_vertex:e3,shadowmask_pars_fragment:t3,skinbase_vertex:n3,skinning_pars_vertex:i3,skinning_vertex:s3,skinnormal_vertex:r3,specularmap_fragment:o3,specularmap_pars_fragment:a3,tonemapping_fragment:l3,tonemapping_pars_fragment:c3,transmission_fragment:f3,transmission_pars_fragment:h3,uv_pars_fragment:u3,uv_pars_vertex:d3,uv_vertex:p3,worldpos_vertex:m3,background_vert:g3,background_frag:x3,backgroundCube_vert:y3,backgroundCube_frag:v3,cube_vert:_3,cube_frag:b3,depth_vert:S3,depth_frag:M3,distance_vert:w3,distance_frag:T3,equirect_vert:A3,equirect_frag:E3,linedashed_vert:R3,linedashed_frag:C3,meshbasic_vert:I3,meshbasic_frag:P3,meshlambert_vert:L3,meshlambert_frag:z3,meshmatcap_vert:D3,meshmatcap_frag:N3,meshnormal_vert:k3,meshnormal_frag:U3,meshphong_vert:O3,meshphong_frag:F3,meshphysical_vert:B3,meshphysical_frag:G3,meshtoon_vert:H3,meshtoon_frag:V3,points_vert:W3,points_frag:X3,shadow_vert:q3,shadow_frag:Y3,sprite_vert:Z3,sprite_frag:J3},qc=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new yc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ct(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:Jo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:Xo});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===ms&&(t.minFilter=bn),new el(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},sd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new el(1,10,null),this._boxMesh=new je(new Ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===br||e.mapping===io?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dy(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zy(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rd(n,e,t){return new qc(n,{minFilter:ms,generateMipmaps:e,type:xs,colorSpace:hc,depthBuffer:t})}function rl(n,e,t){return new Pi({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:xi,blending:Xo,depthTest:!1,depthWrite:!1})}function zy(n){return rl(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dy(n){return rl(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var K3=256,Ny=256,$3=512,Ym=class{constructor(e){this._cubeMapGenerator=new sd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ed(6/r),16),K3),a=Math.min(2*o,Ny),c=2/a,f=2/o,h=Math.max(Math.sqrt(Math.max(r*r-f*f/3-c*c/6,0)),.25*f);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=rd(o,!1,!1),i.texture.minFilter=bn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=j3());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===br||e.mapping===io?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ed(s),Ny),$3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function j3(){return rl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Ks={basic:{uniforms:oi([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:oi([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:oi([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:oi([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:oi([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new $e(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:oi([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:oi([Pe.points,Pe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:oi([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:oi([Pe.common,Pe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:oi([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:oi([Pe.sprite,Pe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:oi([Pe.common,Pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:oi([Pe.lights,Pe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ks.physical={uniforms:oi([Ks.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var nd={r:0,b:0,g:0},Q3=new on,tv=new at;tv.set(-1,0,0,0,1,0,0,0,1);function ew(n,e,t,i,s,r){let o=new $e(0),a=s===!0?0:1,c,f,h=null,u=0,d=null,m=new WeakMap,l=null;function x(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let y=M.mapping;(y===br||y===io||y===Nc||y===kc)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(A):M=e.get(M)}return M}function p(A){let M=A.background,y=m.get(A);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},m.set(A,y));let b=A.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==b){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;l===null&&(l=new Ym(n)),y.renderTarget=l.fromTexture(M,b,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function g(A){let M=!1,y=x(A);y===null?S(o,a):y&&y.isColor&&(S(y,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,M){let y=x(M);y&&y.isCubeTexture?(f===void 0&&(f=new je(new Ct(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Jo(Ks.backgroundCube.uniforms),vertexShader:Ks.backgroundCube.vertexShader,fragmentShader:Ks.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=y,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Q3.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(tv),f.material.toneMapped=St.getTransfer(y.colorSpace)!==Ft,(h!==y||u!==y.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new je(new wt(2,2),new Pi({name:"BackgroundMaterial",uniforms:Jo(Ks.background.uniforms),vertexShader:Ks.background.vertexShader,fragmentShader:Ks.background.fragmentShader,side:no,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=St.getTransfer(y.colorSpace)!==Ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function S(A,M){A.getRGB(nd,Gm(n)),t.buffers.color.setClear(nd.r,nd.g,nd.b,M,r)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,l!==null&&(l.dispose(),l=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,S(o,a)},render:g,addToRenderList:v,dispose:_}}function tw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,C,w,E,L){let k=!1,U=u(I,E,w,C);r!==U&&(r=U,f(r.object)),k=m(I,E,w,L),k&&l(I,E,w,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(I,C,w,E),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return n.createVertexArray()}function f(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function u(I,C,w,E){let L=E.wireframe===!0,k=i[C.id];k===void 0&&(k={},i[C.id]=k);let U=I.isInstancedMesh===!0?I.id:0,G=k[U];G===void 0&&(G={},k[U]=G);let B=G[w.id];B===void 0&&(B={},G[w.id]=B);let W=B[L];return W===void 0&&(W=d(c()),B[L]=W),W}function d(I){let C=[],w=[],E=[];for(let L=0;L<t;L++)C[L]=0,w[L]=0,E[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:w,attributeDivisors:E,object:I,attributes:{},index:null}}function m(I,C,w,E){let L=r.attributes,k=C.attributes,U=0,G=w.getAttributes();for(let B in G)if(G[B].location>=0){let oe=L[B],ue=k[B];if(ue===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(ue=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(ue=I.instanceColor)),oe===void 0||oe.attribute!==ue||ue&&oe.data!==ue.data)return!0;U++}return r.attributesNum!==U||r.index!==E}function l(I,C,w,E){let L={},k=C.attributes,U=0,G=w.getAttributes();for(let B in G)if(G[B].location>=0){let oe=k[B];oe===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(oe=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(oe=I.instanceColor));let ue={};ue.attribute=oe,oe&&oe.data&&(ue.data=oe.data),L[B]=ue,U++}r.attributes=L,r.attributesNum=U,r.index=E}function x(){let I=r.newAttributes;for(let C=0,w=I.length;C<w;C++)I[C]=0}function p(I){g(I,0)}function g(I,C){let w=r.newAttributes,E=r.enabledAttributes,L=r.attributeDivisors;w[I]=1,E[I]===0&&(n.enableVertexAttribArray(I),E[I]=1),L[I]!==C&&(n.vertexAttribDivisor(I,C),L[I]=C)}function v(){let I=r.newAttributes,C=r.enabledAttributes;for(let w=0,E=C.length;w<E;w++)C[w]!==I[w]&&(n.disableVertexAttribArray(w),C[w]=0)}function S(I,C,w,E,L,k,U){U===!0?n.vertexAttribIPointer(I,C,w,L,k):n.vertexAttribPointer(I,C,w,E,L,k)}function _(I,C,w,E){x();let L=E.attributes,k=w.getAttributes(),U=C.defaultAttributeValues;for(let G in k){let B=k[G];if(B.location>=0){let W=L[G];if(W===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let oe=W.normalized,ue=W.itemSize,qe=e.get(W);if(qe===void 0)continue;let $=qe.buffer,pe=qe.type,_e=qe.bytesPerElement,Y=pe===n.INT||pe===n.UNSIGNED_INT||W.gpuType===yu;if(W.isInterleavedBufferAttribute){let j=W.data,Se=j.isInterleavedBuffer===!0?j.stride:j.itemSize,ke=W.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)g(B.location+K,j.meshPerAttribute);I.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let K=0;K<B.locationSize;K++)p(B.location+K);n.bindBuffer(n.ARRAY_BUFFER,$);for(let K=0;K<B.locationSize;K++)S(B.location+K,ue/B.locationSize,pe,oe,Se*_e,(ke+ue/B.locationSize*K)*_e,Y)}else{if(W.isInstancedBufferAttribute){for(let j=0;j<B.locationSize;j++)g(B.location+j,W.meshPerAttribute);I.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let j=0;j<B.locationSize;j++)p(B.location+j);n.bindBuffer(n.ARRAY_BUFFER,$);for(let j=0;j<B.locationSize;j++)S(B.location+j,ue/B.locationSize,pe,oe,ue*_e,ue/B.locationSize*j*_e,Y)}}else if(U!==void 0){let oe=U[G];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(B.location,oe);break;case 3:n.vertexAttrib3fv(B.location,oe);break;case 4:n.vertexAttrib4fv(B.location,oe);break;default:n.vertexAttrib1fv(B.location,oe)}}}}v()}function A(){N();for(let I in i){let C=i[I];for(let w in C){let E=C[w];for(let L in E){let k=E[L];for(let U in k)h(k[U].object),delete k[U];delete E[L]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;let C=i[I.id];for(let w in C){let E=C[w];for(let L in E){let k=E[L];for(let U in k)h(k[U].object),delete k[U];delete E[L]}}delete i[I.id]}function y(I){for(let C in i){let w=i[C];for(let E in w){let L=w[E];if(L[I.id]===void 0)continue;let k=L[I.id];for(let U in k)h(k[U].object),delete k[U];delete L[I.id]}}}function b(I){for(let C in i){let w=i[C],E=I.isInstancedMesh===!0?I.id:0,L=w[E];if(L!==void 0){for(let k in L){let U=L[k];for(let G in U)h(U[G].object),delete U[G];delete L[k]}delete w[E],Object.keys(w).length===0&&delete i[C]}}}function N(){P(),o=!0,r!==s&&(r=s,f(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function nw(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),t.update(f,i,h))}function a(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function iw(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==ys&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Li&&y!==zi&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",h=c(f);h!==f&&(rt("WebGLRenderer:",f,"not supported, using",h,"instead."),f=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),l=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:l,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:A,samples:M}}function sw(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ps,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let l=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||l===null||l.length===0||r&&!p)r?h(null):f();else{let v=r?0:i,S=v*4,_=g.clippingState||null;c.value=_,_=h(l,d,S,m);for(let A=0;A!==S;++A)_[A]=t[A];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function f(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,m,l){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,l!==!0||p===null){let g=m+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,_=m;S!==x;++S,_+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var ky=256,rw=3,ow=20,nv=256,iv=16,aw=3,lw=new H,cw=new $e,od=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=lw}=r,c=this._renderer;this._setSize(o);let f=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,l=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(cw));let p=new el(i,s,h);return p.position.copy(a),p.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=l,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ky,ed(e))}_fromTexture(e,t){e.mapping===br||e.mapping===io?this._setSize(e.image.length===0?ky:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=rd(e,!1,!1),i=Math.log2(e)-rw;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fw(),this._integrationMaterial=hw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/iv);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-aw)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(nv*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uw());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function fw(){return rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nv}u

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
	`)}function hw(){return rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iv}},`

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
	`)}function uw(){return rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ow}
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
	`)}function dw(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Nc||m===kc)if(e.has(d)){let l=e.get(d).texture;return a(l,d.mapping)}else{let l=d.image;if(l&&l.height>0){let x=new qc(l.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",f),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,l=m===Nc||m===kc,x=m===br||m===io;if(l||x){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new od(n)),p=l?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return l&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new od(n)),p=l?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,m){return m===Nc?d.mapping=br:m===kc&&(d.mapping=io),d}function c(d){let m=0,l=6;for(let x=0;x<l;x++)d[x]!==void 0&&m++;return m===l}function f(d){let m=d.target;m.removeEventListener("dispose",f);let l=e.get(m);l!==void 0&&(e.delete(m),l.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let l=t.get(m);l!==void 0&&(t.delete(m),l.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function pw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Bs("WebGLRenderer: "+i+" extension not supported."),s}}}function mw(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(l=>delete s[l]);function a(l){c(l.target)}function c(l){l.index!==null&&e.remove(l.index);for(let p in l.attributes)e.remove(l.attributes[p]);l.removeEventListener("dispose",a),delete s[l.id],o.unregister(l);let x=r.get(l);x&&(e.remove(x),r.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function f(l,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(l){let x=l.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function u(l){let x=l.index,p=l.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,S=p.count>=65535?Ya:qa,_=new S(Math.ceil(v/3)*6,1),A=_.array;if(x!==null){let y=x.array;g=x.version;for(let b=0,N=0;b<v;b+=3){let P=y[b+0],I=y[b+1],C=y[b+2];A[N++]=P,A[N++]=I,A[N++]=I,A[N++]=C,A[N++]=C,A[N++]=P}}else{g=p.version;for(let y=0,b=0;y<v;y+=3){let N=y+0,P=y+1,I=y+2;A[b++]=N,A[b++]=P,A[b++]=P,A[b++]=I,A[b++]=I,A[b++]=N}}_.version=g;let M=r.get(l);M&&e.remove(M),r.set(l,_)}function d(l){let x=r.get(l);if(x){let p=l.index;p!==null&&x.version<p.version&&u(l)}else u(l);return r.get(l)}function m(){for(let l in s){let x=s[l].deref();x!==void 0&&c(x)}}return{get:f,update:h,getWireframeAttribute:d,dispose:m}}function gw(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function f(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),t.update(d,i,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=f,this.renderMultiDraw=h}function xw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function yw(n,e,t){let i=new WeakMap,s=new Dt;function r(o,a,c){let f=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let N=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,l=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;m===!0&&(S=1),l===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*A*4*u),y=new pc(M,_,A,u);y.type=zi,y.needsUpdate=!0;let b=S*4;for(let P=0;P<u;P++){let I=p[P],C=g[P],w=v[P],E=_*A*4*P;for(let L=0;L<I.count;L++){let k=L*b;m===!0&&(s.fromBufferAttribute(I,L),M[E+k+0]=s.x,M[E+k+1]=s.y,M[E+k+2]=s.z,M[E+k+3]=0),l===!0&&(s.fromBufferAttribute(C,L),M[E+k+4]=s.x,M[E+k+5]=s.y,M[E+k+6]=s.z,M[E+k+7]=0),x===!0&&(s.fromBufferAttribute(w,L),M[E+k+8]=s.x,M[E+k+9]=s.y,M[E+k+10]=s.z,M[E+k+11]=w.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new Ye(_,A)},i.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<f.length;x++)m+=f[x];let l=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",l),c.getUniforms().setValue(n,"morphTargetInfluences",f)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function vw(n,e,t,i,s){let r=new WeakMap;function o(f){let h=s.render.frame,u=f.geometry,d=e.get(f,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),f.isInstancedMesh&&(f.hasEventListener("dispose",c)===!1&&f.addEventListener("dispose",c),r.get(f)!==h&&(t.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,n.ARRAY_BUFFER),r.set(f,h))),f.isSkinnedMesh){let m=f.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function c(f){let h=f.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var _w={[vm]:"LINEAR_TONE_MAPPING",[_m]:"REINHARD_TONE_MAPPING",[bm]:"CINEON_TONE_MAPPING",[Sm]:"ACES_FILMIC_TONE_MAPPING",[wm]:"AGX_TONE_MAPPING",[Tm]:"NEUTRAL_TONE_MAPPING",[Mm]:"CUSTOM_TONE_MAPPING"};function bw(n,e,t,i,s,r){let o=new mi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,f=null,h=new yn;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let u=new tu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(h,u),m=new Ic(-1,1,1,-1,0,1),l=null,x=null,p=!1,g,v=null,S=[],_=!1,A=performance.now();this.setSize=function(M,y){o.setSize(M,y),a!==null&&a.setSize(M,y),c!==null&&c.setSize(M,y);for(let b=0;b<S.length;b++){let N=S[b];N.setSize&&N.setSize(M,y)}},this.setEffects=function(M){S=M,_=S.length>0&&S[0].isRenderPass===!0;let y=o.width,b=o.height;S.length>0&&a===null&&(a=new mi(y,b,{type:xs,depthBuffer:!1,stencilBuffer:!1}),c=new mi(y,b,{type:xs,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&S.some(P=>P.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&f===null&&(f=new vr(y,b),r===!0&&(f.format=Zs,f.type=Yo)),o.dispose(),o.depthTexture=N?f:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let P=0;P<S.length;P++){let I=S[P];I.setSize&&I.setSize(y,b),N&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(f)}},this.begin=function(M,y){if(p||M.toneMapping===Ys&&S.length===0)return!1;if(v=y,y!==null){let b=y.width,N=y.height;(o.width!==b||o.height!==N)&&this.setSize(b,N)}return _===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Ys,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=g,p=!0;let y=performance.now(),b=(y-A)/1e3;A=y;let N=o,P=a;for(let I=0;I<S.length;I++){let C=S[I];C.enabled!==!1&&(C.render(M,P,N,b),C.needsSwap!==!1&&(N=P,P=P===a?c:a))}if(l!==M.outputColorSpace||x!==M.toneMapping){l=M.outputColorSpace,x=M.toneMapping,u.defines={},St.getTransfer(l)===Ft&&(u.defines.SRGB_TRANSFER="");let I=_w[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(v),M.render(d,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),f!==null&&f.dispose(),h.dispose(),u.dispose()}}var sv=new Yn,rv=new vr(1,1),ov=new vc(1),av=new pc,lv=new $h,cv=new yc,Uy=[],Oy=[],Fy=new Float32Array(16),By=new Float32Array(9),Gy=new Float32Array(4);function ol(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Uy[s];if(r===void 0&&(r=new Float32Array(s),Uy[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ld(n,e){let t=Oy[e];t===void 0&&(t=new Int32Array(e),Oy[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Sw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2fv(this.addr,e),zn(t,e)}}function ww(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;n.uniform3fv(this.addr,e),zn(t,e)}}function Tw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4fv(this.addr,e),zn(t,e)}}function Aw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zn(t,e)}else{if(Ln(t,i))return;Gy.set(i),n.uniformMatrix2fv(this.addr,!1,Gy),zn(t,i)}}function Ew(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zn(t,e)}else{if(Ln(t,i))return;By.set(i),n.uniformMatrix3fv(this.addr,!1,By),zn(t,i)}}function Rw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zn(t,e)}else{if(Ln(t,i))return;Fy.set(i),n.uniformMatrix4fv(this.addr,!1,Fy),zn(t,i)}}function Cw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2iv(this.addr,e),zn(t,e)}}function Pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3iv(this.addr,e),zn(t,e)}}function Lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4iv(this.addr,e),zn(t,e)}}function zw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2uiv(this.addr,e),zn(t,e)}}function Nw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3uiv(this.addr,e),zn(t,e)}}function kw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4uiv(this.addr,e),zn(t,e)}}function cd(n){return n.version===0&&(n.compareFunction=Um,n.needsUpdate=!0),n}function Uw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=cd(rv):r=sv,t.setTexture2D(e||r,s)}function Ow(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||lv,s)}function Fw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=cd(ov):r=cv,t.setTextureCube(e||r,s)}function Bw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||av,s)}function Gw(n){switch(n){case 5126:return Sw;case 35664:return Mw;case 35665:return ww;case 35666:return Tw;case 35674:return Aw;case 35675:return Ew;case 35676:return Rw;case 5124:case 35670:return Cw;case 35667:case 35671:return Iw;case 35668:case 35672:return Pw;case 35669:case 35673:return Lw;case 5125:return zw;case 36294:return Dw;case 36295:return Nw;case 36296:return kw;case 35678:case 36198:case 36298:case 36306:case 35682:return Uw;case 35679:case 36299:case 36307:return Ow;case 35680:case 36300:case 36308:case 36293:return Fw;case 36289:case 36303:case 36311:case 36292:return Bw}}function Hw(n,e){n.uniform1fv(this.addr,e)}function Vw(n,e){let t=ol(e,this.size,2);n.uniform2fv(this.addr,t)}function Ww(n,e){let t=ol(e,this.size,3);n.uniform3fv(this.addr,t)}function Xw(n,e){let t=ol(e,this.size,4);n.uniform4fv(this.addr,t)}function qw(n,e){let t=ol(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Yw(n,e){let t=ol(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zw(n,e){let t=ol(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jw(n,e){n.uniform1iv(this.addr,e)}function Kw(n,e){n.uniform2iv(this.addr,e)}function $w(n,e){n.uniform3iv(this.addr,e)}function jw(n,e){n.uniform4iv(this.addr,e)}function Qw(n,e){n.uniform1uiv(this.addr,e)}function eT(n,e){n.uniform2uiv(this.addr,e)}function tT(n,e){n.uniform3uiv(this.addr,e)}function nT(n,e){n.uniform4uiv(this.addr,e)}function iT(n,e,t){let i=this.cache,s=e.length,r=ld(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),zn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=cd(rv):o=sv;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function sT(n,e,t){let i=this.cache,s=e.length,r=ld(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),zn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||lv,r[o])}function rT(n,e,t){let i=this.cache,s=e.length,r=ld(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),zn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=cd(ov):o=cv;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function oT(n,e,t){let i=this.cache,s=e.length,r=ld(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),zn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||av,r[o])}function aT(n){switch(n){case 5126:return Hw;case 35664:return Vw;case 35665:return Ww;case 35666:return Xw;case 35674:return qw;case 35675:return Yw;case 35676:return Zw;case 5124:case 35670:return Jw;case 35667:case 35671:return Kw;case 35668:case 35672:return $w;case 35669:case 35673:return jw;case 5125:return Qw;case 36294:return eT;case 36295:return tT;case 36296:return nT;case 35678:case 36198:case 36298:case 36306:case 35682:return iT;case 35679:case 36299:case 36307:return sT;case 35680:case 36300:case 36308:case 36293:return rT;case 36289:case 36303:case 36311:case 36292:return oT}}var Zm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gw(t.type)}},Jm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aT(t.type)}},Km=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Xm=/(\w+)(\])?(\[|\.)?/g;function Hy(n,e){n.seq.push(e),n.map[e.id]=e}function lT(n,e,t){let i=n.name,s=i.length;for(Xm.lastIndex=0;;){let r=Xm.exec(i),o=Xm.lastIndex,a=r[1],c=r[2]==="]",f=r[3];if(c&&(a=a|0),f===void 0||f==="["&&o+2===s){Hy(t,f===void 0?new Zm(a,n,e):new Jm(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Km(a),Hy(t,u)),t=u}}}var sl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);lT(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Vy(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var cT=37297,fT=0;function hT(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Wy=new at;function uT(n){St._getMatrix(Wy,St.workingColorSpace,n);let e=`mat3( ${Wy.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case uc:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xy(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+hT(n.getShaderSource(e),a)}else return r}function dT(n,e){let t=uT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pT={[vm]:"Linear",[_m]:"Reinhard",[bm]:"Cineon",[Sm]:"ACESFilmic",[wm]:"AgX",[Tm]:"Neutral",[Mm]:"Custom"};function mT(n,e){let t=pT[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var id=new H;function gT(){St.getLuminanceCoefficients(id);let n=id.x.toFixed(4),e=id.y.toFixed(4),t=id.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xc).join(`
`)}function yT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Xc(n){return n!==""}function qy(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yy(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _T=/^[ \t]*#include +<([\w\d./]+)>/gm;function $m(n){return n.replace(_T,bT)}function bT(n,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $m(t)}var ST=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zy(n){return n.replace(ST,MT)}function MT(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jy(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var wT={[Lc]:"SHADOWMAP_TYPE_PCF",[tl]:"SHADOWMAP_TYPE_VSM"};function TT(n){return wT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var AT={[io]:"ENVMAP_MODE_REFRACTION"};function ET(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":AT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var RT={[Dc]:"ENVMAP_BLENDING_MULTIPLY",[hy]:"ENVMAP_BLENDING_MIX",[uy]:"ENVMAP_BLENDING_ADD"};function CT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":RT[n.combine]||"ENVMAP_BLENDING_NONE"}function IT(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=TT(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ET(t),u=CT(t),d=xT(t),m=yT(r),l=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Xc).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Xc).join(`
`),p.length>0&&(p+=`
`)):(x=[Jy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xc).join(`
`),p=[Jy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ys?"#define TONE_MAPPING":"",t.toneMapping!==Ys?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ys?mT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,dT("linearToOutputTexel",t.outputColorSpace),gT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xc).join(`
`)),o=$m(o),o=qy(o,t),o=Yy(o,t),a=$m(a),a=qy(a,t),a=Yy(a,t),o=Zy(o),a=Zy(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Bm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+o,S=g+p+a,_=Vy(s,s.VERTEX_SHADER,v),A=Vy(s,s.FRAGMENT_SHADER,S);s.attachShader(l,_),s.attachShader(l,A),t.index0AttributeName!==void 0?s.bindAttribLocation(l,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(l,0,"position"),s.linkProgram(l);function M(P){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(l)||"",C=s.getShaderInfoLog(_)||"",w=s.getShaderInfoLog(A)||"",E=I.trim(),L=C.trim(),k=w.trim(),U=!0,G=!0;if(s.getProgramParameter(l,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,l,_,A);else{let B=Xy(s,_,"vertex"),W=Xy(s,A,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(l,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+E+`
`+B+`
`+W)}else E!==""?rt("WebGLProgram: Program Info Log:",E):(L===""||k==="")&&(G=!1);G&&(P.diagnostics={runnable:U,programLog:E,vertexShader:{log:L,prefix:x},fragmentShader:{log:k,prefix:p}})}s.deleteShader(_),s.deleteShader(A),y=new sl(s,l),b=vT(s,l)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(l,cT)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(l),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fT++,this.cacheKey=e,this.usedTimes=1,this.program=l,this.vertexShader=_,this.fragmentShader=A,this}var PT=0,jm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qm(e),t.set(e,i)),i}},Qm=class{constructor(e){this.id=PT++,this.code=e,this.usedTimes=0}};function LT(n){return n===so||n===Gc||n===Hc}function zT(n,e,t,i,s,r){let o=new mc,a=new jm,c=new Set,f=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function l(y,b,N,P,I,C){let w=P.fog,E=I.geometry,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=e.get(y.envMap||L,k),G=d[y.type],B=i.precision;y.precision!==null&&(B=i.getMaxPrecision(y.precision),B!==y.precision&&rt("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));let W=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,oe=W!==void 0?W.length:0,ue=0;E.morphAttributes.position!==void 0&&(ue=1),E.morphAttributes.normal!==void 0&&(ue=2),E.morphAttributes.color!==void 0&&(ue=3);let qe,$,pe,_e;if(G){let Ce=Ks[G];qe=Ce.vertexShader,$=Ce.fragmentShader}else{qe=y.vertexShader,$=y.fragmentShader;let Ce=a.getVertexShaderStage(y),ht=a.getFragmentShaderStage(y);a.update(y,Ce,ht),pe=Ce.id,_e=ht.id}let Y=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),Se=I.isInstancedMesh===!0,ke=I.isBatchedMesh===!0,K=!!y.map,fe=!!y.matcap,Ee=!!U,ce=Ee&&U.isPMREMTexture===!0,Ie=!!y.aoMap,Ge=!!y.lightMap,ft=!!y.bumpMap&&y.wireframe===!1,Ze=!!y.normalMap,hn=!!y.displacementMap,_n=!!y.emissiveMap,Vn=!!y.metalnessMap,wi=!!y.roughnessMap,Z=y.anisotropy>0,D=y.clearcoat>0,ye=y.diffuseRoughness>0,be=y.dispersion>0,Te=y.retroreflectivity>0,ne=y.iridescence>0,Qe=y.sheen>0,Le=y.transmission>0,Ue=Z&&!!y.anisotropyMap,z=D&&!!y.clearcoatMap,T=D&&!!y.clearcoatNormalMap,V=D&&!!y.clearcoatRoughnessMap,re=ye&&!!y.diffuseRoughnessMap,ie=ne&&!!y.iridescenceMap,me=ne&&!!y.iridescenceThicknessMap,se=Qe&&!!y.sheenColorMap,Q=Qe&&!!y.sheenRoughnessMap,ee=!!y.specularMap,ve=!!y.specularColorMap,Oe=!!y.specularIntensityMap,O=Le&&!!y.transmissionMap,te=Le&&!!y.thicknessMap,ae=!!y.gradientMap,ge=!!y.alphaMap,Ae=y.alphaTest>0,Re=!!y.alphaHash,nt=!!y.extensions,le=Ys;y.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(le=n.toneMapping);let ct=ce?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,We={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:qe,fragmentShader:$,defines:y.defines,customVertexShaderID:pe,customFragmentShaderID:_e,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:ke,batchingColor:ke&&I._colorsTexture!==null,instancing:Se,instancingColor:Se&&I.instanceColor!==null,instancingMorph:Se&&I.morphTexture!==null,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:K,matcap:fe,envMap:Ee,envMapMode:Ee&&U.mapping,envMapPMREM:ce,envMapMaxLod:ce?ct.length-1:null,envMapSize:ce?ct[0].width:null,aoMap:Ie,lightMap:Ge,bumpMap:ft,normalMap:Ze,displacementMap:hn,emissiveMap:_n,normalMapObjectSpace:Ze&&y.normalMapType===my,normalMapTangentSpace:Ze&&y.normalMapType===Vc,packedNormalMap:Ze&&y.normalMapType===Vc&&LT(y.normalMap.format),metalnessMap:Vn,roughnessMap:wi,anisotropy:Z,anisotropyMap:Ue,clearcoat:D,clearcoatMap:z,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:ye,diffuseRoughnessMap:re,dispersion:be,retroreflection:Te,iridescence:ne,iridescenceMap:ie,iridescenceThicknessMap:me,sheen:Qe,sheenColorMap:se,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ve,specularIntensityMap:Oe,transmission:Le,transmissionMap:O,thicknessMap:te,gradientMap:ae,opaque:y.transparent===!1&&y.blending===nl&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ae,alphaHash:Re,combine:y.combine,mapUv:K&&m(y.map.channel),aoMapUv:Ie&&m(y.aoMap.channel),lightMapUv:Ge&&m(y.lightMap.channel),bumpMapUv:ft&&m(y.bumpMap.channel),normalMapUv:Ze&&m(y.normalMap.channel),displacementMapUv:hn&&m(y.displacementMap.channel),emissiveMapUv:_n&&m(y.emissiveMap.channel),metalnessMapUv:Vn&&m(y.metalnessMap.channel),roughnessMapUv:wi&&m(y.roughnessMap.channel),anisotropyMapUv:Ue&&m(y.anisotropyMap.channel),clearcoatMapUv:z&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:me&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:se&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(y.sheenRoughnessMap.channel),specularMapUv:ee&&m(y.specularMap.channel),specularColorMapUv:ve&&m(y.specularColorMap.channel),specularIntensityMapUv:Oe&&m(y.specularIntensityMap.channel),transmissionMapUv:O&&m(y.transmissionMap.channel),thicknessMapUv:te&&m(y.thicknessMap.channel),alphaMapUv:ge&&m(y.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Ze||Z),vertexNormals:!!E.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!E.attributes.uv&&(K||ge),fog:!!w,useFog:y.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||E.attributes.normal===void 0&&Ze===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ue,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:K&&y.map.isVideoTexture===!0&&St.getTransfer(y.map.colorSpace)===Ft,decodeVideoTextureEmissive:_n&&y.emissiveMap.isVideoTexture===!0&&St.getTransfer(y.emissiveMap.colorSpace)===Ft,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===cn,flipSided:y.side===xi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:nt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&y.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)b.push(N),b.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(p(b,y),g(b,y)),b.push(y.customProgramCacheKey),b.join()}function p(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let b=d[y.type],N;if(b){let P=Ks[b];N=Iy.clone(P.uniforms)}else N=y.uniforms;return N}function S(y,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new IT(n,b,y,s),f.push(N),h.set(b,N)),N}function _(y){if(--y.usedTimes===0){let b=f.indexOf(y);f[b]=f[f.length-1],f.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){a.remove(y)}function M(){a.dispose()}return{getParameters:l,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:A,programs:f,dispose:M}}function DT(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function NT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ky(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $y(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,l,x,p,g){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:m,material:l,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},n[e]=v):(v.id=d.id,v.object=d,v.geometry=m,v.material=l,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=g),e++,v}function c(d,m,l,x,p,g,v){v.reversedDepth===!0&&(p=-p);let S=a(d,m,l,x,p,g);l.transmission>0?i.push(S):l.transparent===!0?s.push(S):t.push(S)}function f(d,m,l,x,p,g){let v=a(d,m,l,x,p,g);l.transmission>0?i.unshift(v):l.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,m){t.length>1&&t.sort(d||NT),i.length>1&&i.sort(m||Ky),s.length>1&&s.sort(m||Ky)}function u(){for(let d=e,m=n.length;d<m;d++){let l=n[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:f,finish:u,sort:h}}function kT(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new $y,n.set(i,[o])):s>=r.length?(o=new $y,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function UT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new $e};break;case"SpotLight":t={position:new H,direction:new H,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function OT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var FT=0;function BT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function GT(n){let e=new UT,t=OT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new on,o=new on;function a(f){let h=0,u=0,d=0,m=0,l=0,x=0,p=0,g=0,v=0,S=0,_=0,A=0,M=0,y=0,b=0,N=0;f.sort(BT);for(let I=0,C=f.length;I<C;I++){let w=f[I],E=w.color,L=w.intensity,k=w.distance,U=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===so?U=w.shadow.map.texture:U=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=E.r*L,u+=E.g*L,d+=E.b*L;else if(w.isSunLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,W=t.get(w);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[l]=W,i.sunShadowMap[l]=U;let oe=B.getViewportCount();for(let ue=0;ue<oe;ue++)i.sunShadowMatrix[x+ue]=B.getMatrix(ue),i.sunShadowCascade[x+ue]=B._cascadeData[ue];x+=oe,l++}i.sun[m]=G,m++}else if(w.isDirectionalLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,W=t.get(w);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=w.shadow.matrix,A++}i.directional[p]=G,p++}else if(w.isSpotLight){let G=e.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(E).multiplyScalar(L),G.distance=k,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,i.spot[v]=G;let B=w.shadow;if(w.map&&(i.spotLightMap[b]=w.map,b++,B.updateMatrices(w),w.castShadow&&N++),i.spotLightMatrix[v]=B.matrix,w.castShadow){let W=t.get(w);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=U,y++}v++}else if(w.isRectAreaLight){let G=e.get(w);G.color.copy(E).multiplyScalar(L),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),i.rectArea[S]=G,S++}else if(w.isPointLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let B=w.shadow,W=t.get(w);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=w.shadow.matrix,M++}i.point[g]=G,g++}else if(w.isHemisphereLight){let G=e.get(w);G.skyColor.copy(w.color).multiplyScalar(L),G.groundColor.copy(w.groundColor).multiplyScalar(L),i.hemi[_]=G,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==m||P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==S||P.hemiLength!==_||P.numSunShadows!==l||P.numDirectionalShadows!==A||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==b)&&(i.sun.length=m,i.directional.length=p,i.spot.length=v,i.rectArea.length=S,i.point.length=g,i.hemi.length=_,i.sunShadow.length=l,i.sunShadowMap.length=l,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,P.sunLength=m,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=S,P.hemiLength=_,P.numSunShadows=l,P.numDirectionalShadows=A,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=b,i.version=FT++)}function c(f,h){let u=0,d=0,m=0,l=0,x=0,p=0,g=h.matrixWorldInverse;for(let v=0,S=f.length;v<S;v++){let _=f[v];if(_.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(_.isSpotLight){let A=i.spot[l];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),l++}else if(_.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let A=i.point[m];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),m++}else if(_.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function jy(n){let e=new GT(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function f(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:f,pushLight:o,pushShadow:a}}function HT(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jy(n),e.set(s,[a])):r>=o.length?(a=new jy(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var VT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WT=`uniform sampler2D shadow_pass;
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
}`,XT=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],qT=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Qy=new on,Wc=new H,qm=new H;function YT(n,e,t){let i=new Kr,s=new Ye,r=new Ye,o=new Dt,a=new nu,c=new iu,f={},h=t.maxTextureSize,u={[no]:xi,[xi]:no,[cn]:cn},d=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:VT,fragmentShader:WT}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let l=new yn;l.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(l,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let g=this.type;this.render=function(M,y,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Zx&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lc);let N=n.getRenderTarget(),P=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Xo),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let w=g!==this.type;w&&y.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(L=>L.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,L=M.length;E<L;E++){let k=M[E],U=k.shadow;if(U===void 0){rt("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();s.multiply(G),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,U.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||w===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===tl){if(k.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new mi(s.x,s.y,{format:so,type:xs,minFilter:bn,magFilter:bn,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new vr(s.x,s.y,zi),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=Gs,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Bt,U.map.depthTexture.magFilter=Bt}else k.isPointLight?(U.map=new qc(s.x),U.map.depthTexture=new vc(s.x,gs)):(U.map=new mi(s.x,s.y),U.map.depthTexture=new vr(s.x,s.y,gs)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=Gs,this.type===Lc?(U.map.depthTexture.compareFunction=B?km:Nm,U.map.depthTexture.minFilter=bn,U.map.depthTexture.magFilter=bn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Bt,U.map.depthTexture.magFilter=Bt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let W=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,b);let oe=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let ue=0;ue<W;ue++){let qe=U.getCamera(ue);if(k.isPointLight){let $=U.camera,pe=U.matrix,_e=k.distance||$.far;_e!==$.far&&($.far=_e,$.updateProjectionMatrix()),Wc.setFromMatrixPosition(k.matrixWorld),$.position.copy(Wc),qm.copy($.position),qm.add(XT[ue]),$.up.copy(qT[ue]),$.lookAt(qm),$.updateMatrixWorld(),pe.makeTranslation(-Wc.x,-Wc.y,-Wc.z),Qy.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Qy,$.coordinateSystem,$.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,ue),n.clear();else{ue===0&&(n.setRenderTarget(U.map),n.clear());let $=U.getViewport(ue);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),C.viewport(o)}i=U.getFrustum(ue),_(y,b,qe,k,oe,this.type)}U.isPointLightShadow!==!0&&this.type===tl&&v(U,b),U.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(N,P,I)};function v(M,y){let b=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new mi(s.x,s.y,{format:so,type:xs}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(y,null,b,d,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(y,null,b,m,x,null)}function S(M,y,b,N){let P=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)P=I;else if(P=b.isPointLight===!0?c:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=P.uuid,w=y.uuid,E=f[C];E===void 0&&(E={},f[C]=E);let L=E[w];L===void 0&&(L=P.clone(),E[w]=L,y.addEventListener("dispose",A)),P=L}if(P.visible=y.visible,P.wireframe=y.wireframe,N===tl?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:u[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let C=n.properties.get(P);C.light=b}return P}function _(M,y,b,N,P,I){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===tl)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let E=e.update(M),L=M.material;if(Array.isArray(L)){let k=E.groups;for(let U=0,G=k.length;U<G;U++){let B=k[U],W=L[B.materialIndex];if(W&&W.visible){let oe=S(M,W,N,I);M.onBeforeShadow(n,M,y,b,E,oe,B),n.renderBufferDirect(b,null,E,oe,M,B),M.onAfterShadow(n,M,y,b,E,oe,B)}}}else if(L.visible){let k=S(M,L,N,I);M.onBeforeShadow(n,M,y,b,E,k,null),n.renderBufferDirect(b,null,E,k,M,null),M.onAfterShadow(n,M,y,b,E,k,null)}}let w=M.children;for(let E=0,L=w.length;E<L;E++)_(w[E],y,b,N,P,I)}function A(M){M.target.removeEventListener("dispose",A);for(let b in f){let N=f[b],P=M.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function ZT(n,e){function t(){let O=!1,te=new Dt,ae=null,ge=new Dt(0,0,0,0);return{setMask:function(Ae){ae!==Ae&&!O&&(n.colorMask(Ae,Ae,Ae,Ae),ae=Ae)},setLocked:function(Ae){O=Ae},setClear:function(Ae,Re,nt,le,ct){ct===!0&&(Ae*=le,Re*=le,nt*=le),te.set(Ae,Re,nt,le),ge.equals(te)===!1&&(n.clearColor(Ae,Re,nt,le),ge.copy(te))},reset:function(){O=!1,ae=null,ge.set(-1,0,0,0)}}}function i(){let O=!1,te=!1,ae=null,ge=null,Ae=null;return{setReversed:function(Re){if(te!==Re){let nt=e.get("EXT_clip_control");Re?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),te=Re;let le=Ae;Ae=null,this.setClear(le)}},getReversed:function(){return te},setTest:function(Re){Re?j(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(Re){ae!==Re&&!O&&(n.depthMask(Re),ae=Re)},setFunc:function(Re){if(te&&(Re=Ty[Re]),ge!==Re){switch(Re){case Fh:n.depthFunc(n.NEVER);break;case Bh:n.depthFunc(n.ALWAYS);break;case Gh:n.depthFunc(n.LESS);break;case Fa:n.depthFunc(n.LEQUAL);break;case Hh:n.depthFunc(n.EQUAL);break;case Vh:n.depthFunc(n.GEQUAL);break;case Wh:n.depthFunc(n.GREATER);break;case Xh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Re}},setLocked:function(Re){O=Re},setClear:function(Re){Ae!==Re&&(Ae=Re,te&&(Re=1-Re),n.clearDepth(Re))},reset:function(){O=!1,ae=null,ge=null,Ae=null,te=!1}}}function s(){let O=!1,te=null,ae=null,ge=null,Ae=null,Re=null,nt=null,le=null,ct=null;return{setTest:function(We){O||(We?j(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(We){te!==We&&!O&&(n.stencilMask(We),te=We)},setFunc:function(We,Ce,ht){(ae!==We||ge!==Ce||Ae!==ht)&&(n.stencilFunc(We,Ce,ht),ae=We,ge=Ce,Ae=ht)},setOp:function(We,Ce,ht){(Re!==We||nt!==Ce||le!==ht)&&(n.stencilOp(We,Ce,ht),Re=We,nt=Ce,le=ht)},setLocked:function(We){O=We},setClear:function(We){ct!==We&&(n.clearStencil(We),ct=We)},reset:function(){O=!1,te=null,ae=null,ge=null,Ae=null,Re=null,nt=null,le=null,ct=null}}}let r=new t,o=new i,a=new s,c={},f=new WeakMap,h={},u={},d={},m=new WeakMap,l=[],x=null,p=!1,g=null,v=null,S=null,_=null,A=null,M=null,y=null,b=new $e(0,0,0),N=0,P=!1,I=null,C=null,w=null,E=null,L=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=G>=2);let W=null,oe={},ue=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),$=new Dt().fromArray(ue),pe=new Dt().fromArray(qe);function _e(O,te,ae,ge){let Ae=new Uint8Array(4),Re=n.createTexture();n.bindTexture(O,Re),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let nt=0;nt<ae;nt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(te+nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return Re}let Y={};Y[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Fa),Ze(!1),hn(mm),j(n.CULL_FACE),Ge(Xo);function j(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Se(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function ke(O,te){return O===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===te&&d[n.READ_FRAMEBUFFER]===te?!1:(n.bindFramebuffer(n.FRAMEBUFFER,te),d[n.DRAW_FRAMEBUFFER]=te,d[n.READ_FRAMEBUFFER]=te,!0):d[O]===te?!1:(n.bindFramebuffer(O,te),d[O]=te,!0)}function K(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),d[O]||null}function fe(O,te){let ae=l,ge=!1;if(O){ae=m.get(te),ae===void 0&&(ae=[],m.set(te,ae));let Ae=O.textures;if(ae.length!==Ae.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,nt=Ae.length;Re<nt;Re++)ae[Re]=n.COLOR_ATTACHMENT0+Re;ae.length=Ae.length,ge=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,ge=!0);ge&&n.drawBuffers(ae)}function Ee(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let ce={[qo]:n.FUNC_ADD,[Jx]:n.FUNC_SUBTRACT,[Kx]:n.FUNC_REVERSE_SUBTRACT};ce[$x]=n.MIN,ce[jx]=n.MAX;let Ie={[Qx]:n.ZERO,[gu]:n.ONE,[ey]:n.SRC_COLOR,[ym]:n.SRC_ALPHA,[oy]:n.SRC_ALPHA_SATURATE,[sy]:n.DST_COLOR,[ny]:n.DST_ALPHA,[ty]:n.ONE_MINUS_SRC_COLOR,[zc]:n.ONE_MINUS_SRC_ALPHA,[ry]:n.ONE_MINUS_DST_COLOR,[iy]:n.ONE_MINUS_DST_ALPHA,[ay]:n.CONSTANT_COLOR,[ly]:n.ONE_MINUS_CONSTANT_COLOR,[cy]:n.CONSTANT_ALPHA,[fy]:n.ONE_MINUS_CONSTANT_ALPHA};function Ge(O,te,ae,ge,Ae,Re,nt,le,ct,We){if(O===Xo){p===!0&&(Se(n.BLEND),p=!1);return}if(p===!1&&(j(n.BLEND),p=!0),O!==mu){if(O!==g||We!==P){if((v!==qo||A!==qo)&&(n.blendEquation(n.FUNC_ADD),v=qo,A=qo),We)switch(O){case nl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mt:n.blendFunc(n.ONE,n.ONE);break;case gm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:tt("WebGLState: Invalid blending: ",O);break}else switch(O){case nl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mt:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gm:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xm:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",O);break}S=null,_=null,M=null,y=null,b.set(0,0,0),N=0,g=O,P=We}return}Ae=Ae||te,Re=Re||ae,nt=nt||ge,(te!==v||Ae!==A)&&(n.blendEquationSeparate(ce[te],ce[Ae]),v=te,A=Ae),(ae!==S||ge!==_||Re!==M||nt!==y)&&(n.blendFuncSeparate(Ie[ae],Ie[ge],Ie[Re],Ie[nt]),S=ae,_=ge,M=Re,y=nt),(le.equals(b)===!1||ct!==N)&&(n.blendColor(le.r,le.g,le.b,ct),b.copy(le),N=ct),g=O,P=!1}function ft(O,te){O.side===cn?Se(n.CULL_FACE):j(n.CULL_FACE);let ae=O.side===xi;te&&(ae=!ae),Ze(ae),O.blending===nl&&O.transparent===!1?Ge(Xo):Ge(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ge=O.stencilWrite;a.setTest(ge),ge&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Vn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(O){I!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),I=O)}function hn(O){O!==qx?(j(n.CULL_FACE),O!==C&&(O===mm?n.cullFace(n.BACK):O===Yx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),C=O}function _n(O){O!==w&&(U&&n.lineWidth(O),w=O)}function Vn(O,te,ae){O?(j(n.POLYGON_OFFSET_FILL),(E!==te||L!==ae)&&(E=te,L=ae,o.getReversed()&&(te=-te,ae=-ae),n.polygonOffset(te,ae))):Se(n.POLYGON_OFFSET_FILL)}function wi(O){O?j(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function Z(O){O===void 0&&(O=n.TEXTURE0+k-1),W!==O&&(n.activeTexture(O),W=O)}function D(O,te,ae){ae===void 0&&(W===null?ae=n.TEXTURE0+k-1:ae=W);let ge=oe[ae];ge===void 0&&(ge={type:void 0,texture:void 0},oe[ae]=ge),(ge.type!==O||ge.texture!==te)&&(W!==ae&&(n.activeTexture(ae),W=ae),n.bindTexture(O,te||Y[O]),ge.type=O,ge.texture=te)}function ye(){let O=oe[W];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function be(){try{n.compressedTexImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function ne(){try{n.texSubImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function Qe(){try{n.texSubImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function Le(){try{n.compressedTexSubImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function z(){try{n.texStorage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function V(){try{n.texImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function re(){try{n.texImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function ie(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function me(O,te){u[O]!==te&&(n.pixelStorei(O,te),u[O]=te)}function se(O){$.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function Q(O){pe.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),pe.copy(O))}function ee(O,te){let ae=f.get(te);ae===void 0&&(ae=new WeakMap,f.set(te,ae));let ge=ae.get(O);ge===void 0&&(ge=n.getUniformBlockIndex(te,O.name),n.uniformBlockBinding(te,ge,ge),ae.set(O,ge))}function ve(O,te,ae){let Ae=f.get(te).get(O);c[Ae]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,ae),c[Ae]=ae)}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,oe={},d={},c={},m=new WeakMap,l=[],x=null,p=!1,g=null,v=null,S=null,_=null,A=null,M=null,y=null,b=new $e(0,0,0),N=0,P=!1,I=null,C=null,w=null,E=null,L=null,$.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:Se,bindFramebuffer:ke,getBoundFramebuffer:K,drawBuffers:fe,useProgram:Ee,setBlending:Ge,setMaterial:ft,setFlipSided:Ze,setCullFace:hn,setLineWidth:_n,setPolygonOffset:Vn,setScissorTest:wi,activeTexture:Z,bindTexture:D,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:Te,texImage2D:V,texImage3D:re,pixelStorei:me,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:ve,texStorage2D:z,texStorage3D:T,texSubImage2D:ne,texSubImage3D:Qe,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ue,scissor:se,viewport:Q,reset:Oe}}function JT(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ye,h=new WeakMap,u=new Set,d,m=new WeakMap,l=new Set,x=new FinalizationRegistry(z=>l.delete(z)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,T){return p?new OffscreenCanvas(z,T):Ga("canvas")}function v(z,T,V){let re=1,ie=Ue(z);if((ie.width>V||ie.height>V)&&(re=V/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let me=Math.floor(re*ie.width),se=Math.floor(re*ie.height);d===void 0&&(d=g(me,se));let Q=T?g(me,se):d;return Q.width=me,Q.height=se,Q.getContext("2d").drawImage(z,0,0,me,se),rt("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+me+"x"+se+")."),Q}else return"data"in z&&rt("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),z;return z}function S(z){return z.type===zi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function _(z){n.generateMipmap(z)}function A(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(z,T,V,re,ie,me=!1){if(z!==null){if(n[z]!==void 0)return n[z];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let se;re&&(se=e.get("EXT_texture_norm16"),se||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8),V===n.UNSIGNED_SHORT&&se&&(Q=se.R16_EXT),V===n.SHORT&&se&&(Q=se.R16_SNORM_EXT)),T===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),T===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8),V===n.UNSIGNED_SHORT&&se&&(Q=se.RG16_EXT),V===n.SHORT&&se&&(Q=se.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),T===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),T===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),T===n.RGB&&(V===n.UNSIGNED_SHORT&&se&&(Q=se.RGB16_EXT),V===n.SHORT&&se&&(Q=se.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),T===n.RGBA){let ee=me?uc:St.getTransfer(ie);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=ee===Ft?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&se&&(Q=se.RGBA16_EXT),V===n.SHORT&&se&&(Q=se.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(z,T){let V;return z?T===null||T===gs||T===Yo?V=n.DEPTH24_STENCIL8:T===zi?V=n.DEPTH32F_STENCIL8:T===il&&(V=n.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===gs||T===Yo?V=n.DEPTH_COMPONENT24:T===zi?V=n.DEPTH_COMPONENT32F:T===il&&(V=n.DEPTH_COMPONENT16),V}function b(z,T){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==Bt&&z.minFilter!==bn?Math.log2(Math.max(T.width,T.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?T.mipmaps.length:1}function N(z){let T=new WeakRef(z);i.get(z).__ref=T,l.add(T),x.register(z,T,T)}function P(z){let T=i.get(z).__ref;T!==void 0&&(l.delete(T),x.unregister(T))}function I(z){w(z.target)}function C(z){E(z.target)}function w(z){z.removeEventListener("dispose",I),P(z),k(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&u.delete(z)}function E(z){z.removeEventListener("dispose",C),P(z),G(z)}function L(){for(let z of l){let T=z.deref();T!==void 0&&(T.isRenderTarget===!0?E(T):w(T))}l.clear(),u.clear()}function k(z){let T=i.get(z);if(T.__webglInit===void 0)return;let V=z.source,re=m.get(V);if(re){let ie=re[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&U(z),Object.keys(re).length===0&&m.delete(V)}i.remove(z)}function U(z){let T=i.get(z);n.deleteTexture(T.__webglTexture);let V=z.source,re=m.get(V);delete re[T.__cacheKey],o.memory.textures--}function G(z){let T=i.get(z);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=z.depthTexture;if(V&&V.renderTarget===z&&w(V),z.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let me=0;me<T.__webglFramebuffer[ie].length;me++)n.deleteFramebuffer(T.__webglFramebuffer[ie][me]);else n.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[ie]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let re=z.textures;for(let ie=0,me=re.length;ie<me;ie++){let se=i.get(re[ie]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove(re[ie])}i.remove(z)}let B=0;function W(){B=0}function oe(){return B}function ue(z){B=z}function qe(){let z=B;return z>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,z}function $(z){let T=[];return T.push(z.wrapS),T.push(z.wrapT),T.push(z.wrapR||0),T.push(z.magFilter),T.push(z.minFilter),T.push(z.anisotropy),T.push(z.internalFormat),T.push(z.format),T.push(z.type),T.push(z.generateMipmaps),T.push(z.mipmapsAutoUpdate),T.push(z.premultiplyAlpha),T.push(z.flipY),T.push(z.unpackAlignment),T.push(z.colorSpace),T.join()}function pe(z,T){let V=i.get(z);if(z.isVideoTexture&&Qe(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&V.__version!==z.version){let re=z.image;if(re===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(V,z,T);return}}else z.isExternalTexture&&(V.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+T)}function _e(z,T){let V=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&V.__version!==z.version){Ge(V,z,T);return}else z.isExternalTexture&&(V.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+T)}function Y(z,T){let V=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&V.__version!==z.version){Ge(V,z,T);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+T)}function j(z,T){let V=i.get(z);if(z.version>0&&V.__version!==z.version){ft(V,z,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+T)}let Se={[gr]:n.REPEAT,[Fs]:n.CLAMP_TO_EDGE,[qh]:n.MIRRORED_REPEAT},ke={[Bt]:n.NEAREST,[xu]:n.NEAREST_MIPMAP_NEAREST,[Em]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[dy]:n.LINEAR_MIPMAP_NEAREST,[ms]:n.LINEAR_MIPMAP_LINEAR},K={[xy]:n.NEVER,[Um]:n.ALWAYS,[yy]:n.LESS,[Nm]:n.LEQUAL,[vy]:n.EQUAL,[km]:n.GEQUAL,[_y]:n.GREATER,[by]:n.NOTEQUAL};function fe(z,T){let V=T.magFilter,re=T.minFilter;if(T.type===zi&&T.format!==Gs&&T.format!==Zs&&e.has("OES_texture_float_linear")===!1&&((V!==Bt||re!==Bt&&re!==xu)&&Bs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Bt,re=re!==Bt&&re!==bn&&T.mipmaps.length>0?xu:Bt),n.texParameteri(z,n.TEXTURE_WRAP_S,Se[T.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,Se[T.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,Se[T.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,ke[V]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,ke[re]),T.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Bt||T.minFilter!==Em&&T.minFilter!==ms||T.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(z,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(z,T){let V=!1;z.__webglInit===void 0&&(z.__webglInit=!0,T.addEventListener("dispose",I),N(T));let re=T.source,ie=m.get(re);ie===void 0&&(ie={},m.set(re,ie));let me=$(T);if(me!==z.__cacheKey){ie[me]===void 0&&(ie[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ie[me].usedTimes++;let se=ie[z.__cacheKey];se!==void 0&&(ie[z.__cacheKey].usedTimes--,se.usedTimes===0&&U(T)),z.__cacheKey=me,z.__webglTexture=ie[me].texture}return V}function ce(z,T,V){return Math.floor(Math.floor(z/V)/T)}function Ie(z,T,V,re){let me=z.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,V,re,T.data);else{me.sort((Oe,O)=>Oe.start-O.start);let se=0;for(let Oe=1;Oe<me.length;Oe++){let O=me[se],te=me[Oe],ae=O.start+O.count,ge=ce(te.start,T.width,4),Ae=ce(O.start,T.width,4);te.start<=ae+1&&ge===Ae&&ce(te.start+te.count-1,T.width,4)===ge?O.count=Math.max(O.count,te.start+te.count-O.start):(++se,me[se]=te)}me.length=se+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Oe=0,O=me.length;Oe<O;Oe++){let te=me[Oe],ae=Math.floor(te.start/4),ge=Math.ceil(te.count/4),Ae=ae%T.width,Re=Math.floor(ae/T.width),nt=ge,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Re,nt,le,V,re,T.data)}z.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function Ge(z,T,V){let re=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=n.TEXTURE_3D);let ie=Ee(z,T),me=T.source;t.bindTexture(re,z.__webglTexture,n.TEXTURE0+V);let se=i.get(me);if(me.version!==se.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let le=St.getPrimaries(St.workingColorSpace),ct=T.colorSpace===Sr?null:St.getPrimaries(T.colorSpace),We=T.colorSpace===Sr||le===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=v(T.image,!1,s.maxTextureSize);ee=Le(T,ee);let ve=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),O=M(T.internalFormat,ve,Oe,T.normalized,T.colorSpace,T.isVideoTexture);fe(re,T);let te,ae=T.mipmaps,ge=T.isVideoTexture!==!0,Ae=se.__version===void 0||ie===!0,Re=me.dataReady,nt=b(T,ee);if(T.isDepthTexture)O=y(T.format===Zs,T.type),Ae&&(ge?t.texStorage2D(n.TEXTURE_2D,1,O,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,O,ee.width,ee.height,0,ve,Oe,null));else if(T.isDataTexture)if(ae.length>0){ge&&Ae&&t.texStorage2D(n.TEXTURE_2D,nt,O,ae[0].width,ae[0].height);for(let le=0,ct=ae.length;le<ct;le++)te=ae[le],ge?Re&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,te.width,te.height,ve,Oe,te.data):t.texImage2D(n.TEXTURE_2D,le,O,te.width,te.height,0,ve,Oe,te.data);T.generateMipmaps=!1}else ge?(Ae&&t.texStorage2D(n.TEXTURE_2D,nt,O,ee.width,ee.height),Re&&Ie(T,ee,ve,Oe)):t.texImage2D(n.TEXTURE_2D,0,O,ee.width,ee.height,0,ve,Oe,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,O,ae[0].width,ae[0].height,ee.depth);for(let le=0,ct=ae.length;le<ct;le++)if(te=ae[le],T.format!==ys)if(ve!==null)if(ge){if(Re)if(T.layerUpdates.size>0){let We=Wm(te.width,te.height,T.format,T.type);for(let Ce of T.layerUpdates){let ht=te.data.subarray(Ce*We/te.data.BYTES_PER_ELEMENT,(Ce+1)*We/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ce,te.width,te.height,1,ve,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,te.width,te.height,ee.depth,ve,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,O,te.width,te.height,ee.depth,0,te.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,te.width,te.height,ee.depth,ve,Oe,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,O,te.width,te.height,ee.depth,0,ve,Oe,te.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&Ae&&t.texStorage2D(n.TEXTURE_2D,nt,O,ae[0].width,ae[0].height);for(let le=0,ct=ae.length;le<ct;le++)te=ae[le],T.format!==ys?ve!==null?ge?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,te.width,te.height,ve,te.data):t.compressedTexImage2D(n.TEXTURE_2D,le,O,te.width,te.height,0,te.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Re&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,te.width,te.height,ve,Oe,te.data):t.texImage2D(n.TEXTURE_2D,le,O,te.width,te.height,0,ve,Oe,te.data)}else if(T.isDataArrayTexture)if(ge){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,O,ee.width,ee.height,ee.depth),Re)if(T.layerUpdates.size>0){let le=Wm(ee.width,ee.height,T.format,T.type);for(let ct of T.layerUpdates){let We=ee.data.subarray(ct*le/ee.data.BYTES_PER_ELEMENT,(ct+1)*le/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,ee.width,ee.height,1,ve,Oe,We)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ve,Oe,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,ee.width,ee.height,ee.depth,0,ve,Oe,ee.data);else if(T.isData3DTexture)ge?(Ae&&t.texStorage3D(n.TEXTURE_3D,nt,O,ee.width,ee.height,ee.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ve,Oe,ee.data)):t.texImage3D(n.TEXTURE_3D,0,O,ee.width,ee.height,ee.depth,0,ve,Oe,ee.data);else if(T.isFramebufferTexture){if(Ae)if(ge)t.texStorage2D(n.TEXTURE_2D,nt,O,ee.width,ee.height);else{let le=ee.width,ct=ee.height;for(let We=0;We<nt;We++)t.texImage2D(n.TEXTURE_2D,We,O,le,ct,0,ve,Oe,null),le>>=1,ct>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let le=n.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==le){le.appendChild(ee),u.add(T),le.onpaint=ht=>{let Mn=ht.changedElements;for(let rs of u)Mn.includes(rs.image)&&(rs.needsUpdate=!0)},le.requestPaint();return}let ct;try{ct=le.getElementImageDefaultSize(ee)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;le.requestPaint();return}let We=Math.ceil(ct.width),Ce=Math.ceil(ct.height);if(We===0||Ce===0)return;(Ae||z.__width!==We||z.__height!==Ce)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,We,Ce,0,n.RGBA,n.UNSIGNED_BYTE,null),z.__width=We,z.__height=Ce),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:We,height:Ce}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ge&&Ae){let le=Ue(ae[0]);t.texStorage2D(n.TEXTURE_2D,nt,O,le.width,le.height)}for(let le=0,ct=ae.length;le<ct;le++)te=ae[le],ge?Re&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve,Oe,te):t.texImage2D(n.TEXTURE_2D,le,O,ve,Oe,te);T.generateMipmaps=!1}else if(ge){if(Ae){let le=Ue(ee);t.texStorage2D(n.TEXTURE_2D,nt,O,le.width,le.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Oe,ee)}else t.texImage2D(n.TEXTURE_2D,0,O,ve,Oe,ee);S(T)&&T.mipmapsAutoUpdate===!0&&_(re),se.__version=me.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function ft(z,T,V){if(T.image.length!==6)return;let re=Ee(z,T),ie=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+V);let me=i.get(ie);if(ie.version!==me.__version||re===!0){t.activeTexture(n.TEXTURE0+V);let se=St.getPrimaries(St.workingColorSpace),Q=T.colorSpace===Sr?null:St.getPrimaries(T.colorSpace),ee=T.colorSpace===Sr||se===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ve=T.isCompressedTexture||T.image[0].isCompressedTexture,Oe=T.image[0]&&T.image[0].isDataTexture,O=[];for(let Ce=0;Ce<6;Ce++)!ve&&!Oe?O[Ce]=v(T.image[Ce],!0,s.maxCubemapSize):O[Ce]=Oe?T.image[Ce].image:T.image[Ce],O[Ce]=Le(T,O[Ce]);let te=O[0],ae=r.convert(T.format,T.colorSpace),ge=r.convert(T.type),Ae=M(T.internalFormat,ae,ge,T.normalized,T.colorSpace),Re=T.isVideoTexture!==!0,nt=me.__version===void 0||re===!0,le=ie.dataReady,ct=b(T,te);fe(n.TEXTURE_CUBE_MAP,T);let We;if(T.isDepthTexture){if(Ae=y(T.format===Zs,T.type),nt)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,te.width,te.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,te.width,te.height,0,ae,ge,null)}else if(ve){Re&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Ae,te.width,te.height);for(let Ce=0;Ce<6;Ce++){We=O[Ce].mipmaps;for(let ht=0;ht<We.length;ht++){let Mn=We[ht];T.format!==ys?ae!==null?Re?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht,0,0,Mn.width,Mn.height,ae,Mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht,Ae,Mn.width,Mn.height,0,Mn.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht,0,0,Mn.width,Mn.height,ae,ge,Mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht,Ae,Mn.width,Mn.height,0,ae,ge,Mn.data)}}}else{if(We=T.mipmaps,Re&&nt){We.length>0&&ct++;let Ce=Ue(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Ae,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Oe){Re?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,O[Ce].width,O[Ce].height,ae,ge,O[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,O[Ce].width,O[Ce].height,0,ae,ge,O[Ce].data);for(let ht=0;ht<We.length;ht++){let rs=We[ht].image[Ce].image;Re?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht+1,0,0,rs.width,rs.height,ae,ge,rs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht+1,Ae,rs.width,rs.height,0,ae,ge,rs.data)}}else{Re?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ae,ge,O[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,ae,ge,O[Ce]);for(let ht=0;ht<We.length;ht++){let Mn=We[ht];Re?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht+1,0,0,ae,ge,Mn.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht+1,Ae,ae,ge,Mn.image[Ce])}}}S(T)&&T.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),me.__version=ie.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function Ze(z,T,V,re,ie,me){let se=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),ee=M(V.internalFormat,se,Q,V.normalized,V.colorSpace),ve=i.get(T),Oe=i.get(V);if(Oe.__renderTarget=T,!ve.__hasExternalTextures){let O=Math.max(1,T.width>>me),te=Math.max(1,T.height>>me);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,me,ee,O,te,T.depth,0,se,Q,null):t.texImage2D(ie,me,ee,O,te,0,se,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,z),ne(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ie,Oe.__webglTexture,0,Te(T)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ie,Oe.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function hn(z,T,V){if(n.bindRenderbuffer(n.RENDERBUFFER,z),T.depthBuffer){let re=T.depthTexture,ie=re&&re.isDepthTexture?re.type:null,me=y(T.stencilBuffer,ie),se=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ne(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(T),me,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(T),me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,z)}else{let re=T.textures;for(let ie=0;ie<re.length;ie++){let me=re[ie],se=r.convert(me.format,me.colorSpace),Q=r.convert(me.type),ee=M(me.internalFormat,se,Q,me.normalized,me.colorSpace);ne(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(T),ee,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(T),ee,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ee,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _n(z,T,V){let re=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,z),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(T.depthTexture);ie.__renderTarget=T;let me=re?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||me.width!==T.width||me.height!==T.height)&&(me.width=T.width,me.height=T.height,T.depthTexture.needsUpdate=!0),re?j(T.depthTexture,0):pe(T.depthTexture,0);let se=ie.__webglTexture,Q=Te(T),ee=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ve=T.depthTexture.format===Zs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Gs)ne(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ee,se,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ee,se,0);else if(T.depthTexture.format===Zs)ne(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ee,se,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ee,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vn(z){let T=i.get(z),V=z.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==z.depthTexture){let re=z.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),re){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=re}if(z.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let re=0;re<6;re++)_n(T.__webglFramebuffer[re],z,re);else z.texture.mipmaps.length>0?_n(T.__webglFramebuffer[0],z,0):_n(T.__webglFramebuffer,z,0);else if(V){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=n.createRenderbuffer(),hn(T.__webglDepthbuffer[re],z,!1);else{let ie=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,me)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),hn(T.__webglDepthbuffer,z,!1);else{let ie=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function wi(z,T,V){let re=i.get(z);T!==void 0&&Ze(re.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Vn(z)}function Z(z){let T=z.texture,V=i.get(z),re=i.get(T);z.addEventListener("dispose",C),N(z);let ie=z.textures,me=z.isWebGLCubeRenderTarget===!0,se=ie.length>1;if(se||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=T.version,o.memory.textures++),me){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let ee=0;ee<T.mipmaps.length;ee++)V.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else V.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)V.__webglFramebuffer[Q]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(se)for(let Q=0,ee=ie.length;Q<ee;Q++){let ve=i.get(ie[Q]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(z.samples>0&&ne(z)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];V.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let ve=r.convert(ee.format,ee.colorSpace),Oe=r.convert(ee.type),O=M(ee.internalFormat,ve,Oe,ee.normalized,ee.colorSpace,z.isXRRenderTarget===!0),te=Te(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,O,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),hn(V.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),fe(n.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Ze(V.__webglFramebuffer[Q][ee],z,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else Ze(V.__webglFramebuffer[Q],z,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(T)?_(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(se){for(let Q=0,ee=ie.length;Q<ee;Q++){let ve=ie[Q],Oe=i.get(ve),O=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(O=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,Oe.__webglTexture),fe(O,ve),Ze(V.__webglFramebuffer,z,ve,n.COLOR_ATTACHMENT0+Q,O,0),S(ve)&&_(O)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Q=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),fe(Q,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Ze(V.__webglFramebuffer[ee],z,T,n.COLOR_ATTACHMENT0,Q,ee);else Ze(V.__webglFramebuffer,z,T,n.COLOR_ATTACHMENT0,Q,0);S(T)?_(Q):T.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&Vn(z)}function D(z){let T=z.textures;for(let V=0,re=T.length;V<re;V++){let ie=T[V];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let me=A(z),se=i.get(ie).__webglTexture;t.bindTexture(me,se),_(me),t.unbindTexture()}}}let ye=[];function be(z){if(z.samples>0){if(ne(z)===!1){let T=z.textures,V=z.width,re=z.height,ie=n.COLOR_BUFFER_BIT,me=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(z),Q=T.length>1;if(Q)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[ve]);let Oe=i.get(T[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Oe,0)}n.blitFramebuffer(0,0,V,re,0,0,V,re,ie,n.NEAREST),c===!0&&(ye.length=0,ye.push(n.COLOR_ATTACHMENT0+ve),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&ye.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,se.__webglColorRenderbuffer[ve]);let Oe=i.get(T[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,Oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&c){let T=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Te(z){return Math.min(s.maxSamples,z.samples)}function ne(z){let T=i.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Qe(z){let T=o.render.frame;h.get(z)!==T&&(h.set(z,T),z.update())}function Le(z,T){let V=z.colorSpace,re=z.format,ie=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||V!==hc&&V!==Sr&&(St.getTransfer(V)===Ft?(re!==ys||ie!==Li)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",V)),T}function Ue(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(f.width=z.naturalWidth||z.width,f.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(f.width=z.displayWidth,f.height=z.displayHeight):(f.width=z.width,f.height=z.height),f}this.allocateTextureUnit=qe,this.resetTextureUnits=W,this.getTextureUnits=oe,this.setTextureUnits=ue,this.setTexture2D=pe,this.setTexture2DArray=_e,this.setTexture3D=Y,this.setTextureCube=j,this.rebindTextures=wi,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Vn,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=ne,this.dispose=L}function KT(n,e){function t(i,s=Sr){let r,o=St.getTransfer(s);if(i===Li)return n.UNSIGNED_BYTE;if(i===vu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_u)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Im)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rm)return n.BYTE;if(i===Cm)return n.SHORT;if(i===il)return n.UNSIGNED_SHORT;if(i===yu)return n.INT;if(i===gs)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===xs)return n.HALF_FLOAT;if(i===Lm)return n.ALPHA;if(i===zm)return n.RGB;if(i===ys)return n.RGBA;if(i===Gs)return n.DEPTH_COMPONENT;if(i===Zs)return n.DEPTH_STENCIL;if(i===Dm)return n.RED;if(i===bu)return n.RED_INTEGER;if(i===so)return n.RG;if(i===Su)return n.RG_INTEGER;if(i===Mu)return n.RGBA_INTEGER;if(i===Uc||i===Oc||i===Fc||i===Bc)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wu||i===Tu||i===Au||i===Eu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Au)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ru||i===Cu||i===Iu||i===Pu||i===Lu||i===Gc||i===zu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ru||i===Cu)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Iu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pu)return r.COMPRESSED_R11_EAC;if(i===Lu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Gc)return r.COMPRESSED_RG11_EAC;if(i===zu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Du||i===Nu||i===ku||i===Uu||i===Ou||i===Fu||i===Bu||i===Gu||i===Hu||i===Vu||i===Wu||i===Xu||i===qu||i===Yu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Du)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ku)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ou)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zu||i===Ju||i===Ku)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zu)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ju)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ku)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$u||i===ju||i===Hc||i===Qu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$u)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ju)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $T=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jT=`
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

}`,e0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new _c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pi({vertexShader:$T,fragmentShader:jT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},t0=class extends Hs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,f=null,h=null,u=null,d=null,m=null,l=null,x=typeof XRWebGLBinding<"u",p=new e0,g={},v=t.getContextAttributes(),S=null,_=null,A=[],M=[],y=new Ye,b=null,N=null,P=new Bn;P.viewport=new Dt;let I=new Bn;I.viewport=new Dt;let C=[P,I],w=new pu,E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pe=A[$];return pe===void 0&&(pe=new Va,A[$]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function($){let pe=A[$];return pe===void 0&&(pe=new Va,A[$]=pe),pe.getGripSpace()},this.getHand=function($){let pe=A[$];return pe===void 0&&(pe=new Va,A[$]=pe),pe.getHandSpace()};function k($){let pe=M.indexOf($.inputSource);if(pe===-1)return;let _e=A[pe];_e!==void 0&&(_e.update($.inputSource,$.frame,f||o),_e.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let $=0;$<A.length;$++){let pe=M[$];pe!==null&&(M[$]=null,A[$].disconnect(pe))}E=null,L=null,p.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(S),m=null,d=null,u=null,s=null,_=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),N!==null){let $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function($){f=$},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return l},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Y=null,j=null;v.depth&&(j=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=v.stencil?Zs:Gs,Y=v.stencil?Yo:gs);let Se={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new mi(d.textureWidth,d.textureHeight,{format:ys,type:Li,depthTexture:new vr(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new mi(m.framebufferWidth,m.framebufferHeight,{format:ys,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),f=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G($){for(let pe=0;pe<$.removed.length;pe++){let _e=$.removed[pe],Y=M.indexOf(_e);Y>=0&&(M[Y]=null,A[Y].disconnect(_e))}for(let pe=0;pe<$.added.length;pe++){let _e=$.added[pe],Y=M.indexOf(_e);if(Y===-1){for(let Se=0;Se<A.length;Se++)if(Se>=M.length){M.push(_e),Y=Se;break}else if(M[Se]===null){M[Se]=_e,Y=Se;break}if(Y===-1)break}let j=A[Y];j&&j.connect(_e)}}function B($,pe){pe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let pe=$.near,_e=$.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(_e=p.depthFar)),w.near=I.near=P.near=pe,w.far=I.far=P.far=_e,(E!==w.near||L!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),E=w.near,L=w.far),w.layers.mask=$.layers.mask|6,P.layers.mask=w.layers.mask&-5,I.layers.mask=w.layers.mask&-3;let Y=$.parent,j=w.cameras;B(w,Y);for(let Se=0;Se<j.length;Se++)B(j[Se],Y);w.projectionMatrix.copy(P.projectionMatrix),w.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),W($,w,Y)};function W($,pe,_e){_e===null?$.matrix.copy(pe.matrixWorld):($.matrix.copy(_e.matrixWorld),$.matrix.invert(),$.matrix.multiply(pe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pe.projectionMatrix),$.projectionMatrixInverse.copy(pe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Zh*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(w)},this.getCameraTexture=function($){return g[$]};let oe=null;function ue($,pe){if(h=pe.getViewerPose(f||o),l=pe,h!==null){let _e=h.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let Y=!1;_e.length!==w.cameras.length&&(w.cameras.length=0,Y=!0);for(let K=0;K<_e.length;K++){let fe=_e[K],Ee=null;if(m!==null)Ee=m.getViewport(fe);else{let Ie=u.getViewSubImage(d,fe);Ee=Ie.viewport,K===0&&(e.setRenderTargetTextures(_,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(_))}let ce=C[K];ce===void 0&&(ce=new Bn,ce.layers.enable(K),ce.viewport=new Dt,C[K]=ce),ce.matrix.fromArray(fe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(fe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),K===0&&(w.matrix.copy(ce.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Y===!0&&w.cameras.push(ce)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let K=u.getDepthInformation(_e[0]);K&&K.isValid&&K.texture&&p.init(K,s.renderState)}if(j&&j.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let K=0;K<_e.length;K++){let fe=_e[K].camera;if(fe){let Ee=g[fe];Ee||(Ee=new _c,g[fe]=Ee);let ce=u.getCameraImage(fe);Ee.sourceTexture=ce}}}}for(let _e=0;_e<A.length;_e++){let Y=M[_e],j=A[_e];Y!==null&&j!==void 0&&j.update(Y,pe,f||o)}oe&&oe($,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),l=null}let qe=new ev;qe.setAnimationLoop(ue),this.setAnimationLoop=function($){oe=$},this.dispose=function(){}}},QT=new on,fv=new at;fv.set(-1,0,0,0,1,0,0,0,1);function eA(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Gm(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&m(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),l(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,v,S):g.isSpriteMaterial?f(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===xi&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===xi&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),S=v.envMap,_=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(QT.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(fv),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,v,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function f(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xi&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function l(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tA(n,e,t,i){let s={},r={};function o(v,S){let _=S.program;i.uniformBlockBinding(v,_,s[v.id])}function a(v,S){let _=s[v.id];_===void 0&&(l(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",p));let A=S.program;i.updateUBOMapping(v,A);let M=e.render.frame;r[v.id]!==M&&(f(v),r[v.id]=M)}function c(v){let S=n.createBuffer(),_=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function f(v){let S=s[v.id],_=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,y=_.length;M<y;M++){let b=_[M];if(Array.isArray(b))for(let N=0,P=b.length;N<P;N++)h(b[N],M,N,A);else h(b,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,_,A){if(d(v,S,_,A)===!0){let M=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let N=0;N<y.length;N++){let P=y[N],I=x(P,!0);u(P,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function u(v,S,_){typeof v=="number"||typeof v=="boolean"?S[_]=v:v.isMatrix3?(S[_]=v.elements[0],S[_+1]=v.elements[1],S[_+2]=v.elements[2],S[_+3]=0,S[_+4]=v.elements[3],S[_+5]=v.elements[4],S[_+6]=v.elements[5],S[_+7]=0,S[_+8]=v.elements[6],S[_+9]=v.elements[7],S[_+10]=v.elements[8],S[_+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-_),_):v.toArray(S,_)}function d(v,S,_,A){let M=v.value,y=S+"_"+_;if(Array.isArray(M)){A[y]===void 0&&(A[y]=[]);let b=A[y],N=!1;for(let P=0;P<M.length;P++)m(M[P],b,P)===!0&&(N=!0);return N}return m(M,A,y)}function m(v,S,_){if(S[_]===void 0)return typeof v=="number"||typeof v=="boolean"?S[_]=v:ArrayBuffer.isView(v)?S[_]=v.slice():S[_]=v.clone(),!0;{let A=S[_];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return S[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function l(v){let S=v.uniforms,_=0,A=16;for(let y=0,b=S.length;y<b;y++){let N=Array.isArray(S[y])?S[y]:[S[y]];for(let P=0,I=N.length;P<I;P++){let C=N[P],w=Array.isArray(C.value)?C.value:[C.value],E=Array.isArray(S[y])||Array.isArray(C.value),L=_;for(let U=0,G=w.length;U<G;U++){let B=w[U],W=x(B,E),oe=_%A,ue=oe%W.boundary,qe=oe+ue;_+=ue,qe!==0&&A-qe<W.storage&&(_+=A-qe),U===0&&(L=_),_+=W.storage}let k=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new k((_-L)/Float32Array.BYTES_PER_ELEMENT),C.__offset=L}}let M=_%A;return M>0&&(_+=A-M),v.__size=_,v.__cache={},this}function x(v,S){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(v){let S=v.target;S.removeEventListener("dispose",p),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var nA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Js=null;function iA(){return Js===null&&(Js=new Qh(nA,16,16,so,xs),Js.name="DFG_LUT",Js.minFilter=bn,Js.magFilter=bn,Js.wrapS=Fs,Js.wrapT=Fs,Js.generateMipmaps=!1,Js.needsUpdate=!0),Js}var ad=class{constructor(e={}){let{canvas:t=Sy(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Li}=e;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=o;let x=m,p=new Set([Mu,Su,bu]),g=new Set([Li,gs,il,Yo,vu,_u]),v=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,y=[],b=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,I=!1,C=null,w=null,E=null,L=null;this._outputColorSpace=qn;let k=0,U=0,G=null,B=-1,W=null,oe=new Dt,ue=new Dt,qe=null,$=new $e(0),pe=0,_e=t.width,Y=t.height,j=1,Se=null,ke=null,K=new Dt(0,0,_e,Y),fe=new Dt(0,0,_e,Y),Ee=!1,ce=new Kr,Ie=new eu,Ge=!1,ft=!1,Ze=new on,hn=new H,_n=new Dt,Vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wi=!1;function Z(){return G===null?j:1}let D=i;function ye(R,F){return t.getContext(R,F)}let be,Te,ne,Qe,Le,Ue,z,T,V,re,ie,me,se,Q,ee,ve,Oe,O,te,ae,ge,Ae,Re;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),D===null){let F="webgl2";if(D=ye(F,R),D===null)throw ye(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(R){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),tt("WebGLRenderer: "+R.message),R}function nt(){be=new pw(D),be.init(),ge=new KT(D,be),Te=new iw(D,be,e,ge),ne=new ZT(D,be),Te.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),w=D.createFramebuffer(),E=D.createFramebuffer(),L=D.createFramebuffer(),Qe=new xw(D),Le=new DT,Ue=new JT(D,be,ne,Le,Te,ge,Qe),z=new dw(P),T=new gS(D),Ae=new tw(D,T),V=new mw(D,T,Qe,Ae),re=new vw(D,V,T,Ae,Qe),O=new yw(D,Te,Ue),ee=new sw(Le),ie=new zT(P,z,be,Te,Ae,ee),me=new eA(P,Le),se=new kT,Q=new HT(be),Oe=new ew(P,z,ne,re,l,c),ve=new YT(P,re,Te),Re=new tA(D,Qe,Te,ne),te=new nw(D,be,Qe),ae=new gw(D,be,Qe),Qe.programs=ie.programs,P.capabilities=Te,P.extensions=be,P.properties=Le,P.renderLists=se,P.shadowMap=ve,P.state=ne,P.info=Qe}x!==Li&&(N=new bw(x,t.width,t.height,a,s,r));let le=new t0(P,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R===void 0||R===j||(j=R,this.setSize(_e,Y,!1))},this.getSize=function(R){return R.set(_e,Y)},this.setSize=function(R,F,J=!0){if(le.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=R,Y=F,t.width=Math.floor(R*j),t.height=Math.floor(F*j),J===!0&&(t.style.width=R+"px",t.style.height=F+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(_e*j,Y*j).floor()},this.setDrawingBufferSize=function(R,F,J){_e=R,Y=F,j=J,t.width=Math.floor(R*J),t.height=Math.floor(F*J),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,R,F)},this.setEffects=function(R){if(x===Li){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let F=0;F<R.length;F++)if(R[F].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(oe)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,F,J,X){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,F,J,X),ne.viewport(oe.copy(K).multiplyScalar(Z()).round())},this.getScissor=function(R){return R.copy(fe)},this.setScissor=function(R,F,J,X){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,F,J,X),ne.scissor(ue.copy(fe).multiplyScalar(Z()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(R){ne.setScissorTest(Ee=R)},this.setOpaqueSort=function(R){Se=R},this.setTransparentSort=function(R){ke=R},this.getClearColor=function(R){return R.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(R=!0,F=!0,J=!0){let X=0;if(R){let q=!1;if(G!==null){let Me=G.texture.format;q=p.has(Me)}if(q){let Me=G.texture.type,Fe=g.has(Me),we=Oe.getClearColor(),ze=Oe.getClearAlpha(),Je=we.r,st=we.g,bt=we.b;Fe?(v[0]=Je,v[1]=st,v[2]=bt,v[3]=ze,D.clearBufferuiv(D.COLOR,0,v)):(S[0]=Je,S[1]=st,S[2]=bt,S[3]=ze,D.clearBufferiv(D.COLOR,0,S))}else X|=D.COLOR_BUFFER_BIT}F&&(X|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),C=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),N!==null&&N.dispose(),Oe.dispose(),se.dispose(),Q.dispose(),Ue.dispose(),Le.dispose(),z.dispose(),re.dispose(),V.dispose(),Ae.dispose(),Re.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",$0),le.removeEventListener("sessionend",j0),po.stop()};function ct(R){R.preventDefault(),dc("WebGLRenderer: Context Lost."),I=!0}function We(){dc("WebGLRenderer: Context Restored."),I=!1;let R=Qe.autoReset,F=ve.enabled,J=ve.autoUpdate,X=ve.needsUpdate,q=ve.type;nt(),Qe.autoReset=R,ve.enabled=F,ve.autoUpdate=J,ve.needsUpdate=X,ve.type=q}function Ce(R){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ht(R){let F=R.target;F.removeEventListener("dispose",ht),Mn(F)}function Mn(R){rs(R),Le.remove(R)}function rs(R){let F=Le.get(R).programs;F!==void 0&&(F.forEach(function(J){ie.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,J,X,q,Me){F===null&&(F=Vn);let Fe=q.isMesh&&q.matrixWorld.determinantAffine()<0,we=j_(R,F,J,X,q);ne.setMaterial(X,Fe);let ze=J.index,Je=1;if(X.wireframe===!0){if(ze=V.getWireframeAttribute(J),ze===void 0)return;Je=2}let st=J.drawRange,bt=J.attributes.position,He=st.start*Je,xt=(st.start+st.count)*Je;Me!==null&&(He=Math.max(He,Me.start*Je),xt=Math.min(xt,(Me.start+Me.count)*Je)),ze!==null?(He=Math.max(He,0),xt=Math.min(xt,ze.count)):bt!=null&&(He=Math.max(He,0),xt=Math.min(xt,bt.count));let gn=xt-He;if(gn<0||gn===1/0)return;Ae.setup(q,X,we,J,ze);let $t,qt=te;if(ze!==null&&($t=T.get(ze),qt=ae,qt.setIndex($t)),q.isMesh)X.wireframe===!0?(ne.setLineWidth(X.wireframeLinewidth*Z()),qt.setMode(D.LINES)):qt.setMode(D.TRIANGLES);else if(q.isLine){let jn=X.linewidth;jn===void 0&&(jn=1),ne.setLineWidth(jn*Z()),q.isLineSegments?qt.setMode(D.LINES):q.isLineLoop?qt.setMode(D.LINE_LOOP):qt.setMode(D.LINE_STRIP)}else q.isPoints?qt.setMode(D.POINTS):q.isSprite&&qt.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(be.get("WEBGL_multi_draw"))qt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let jn=q._multiDrawStarts,Be=q._multiDrawCounts,fi=q._multiDrawCount,Lt=ze?T.get(ze).bytesPerElement:1,mo=Le.get(X).currentProgram.getUniforms();for(let Qn=0;Qn<fi;Qn++)mo.setValue(D,"_gl_DrawID",Qn),qt.render(jn[Qn]/Lt,Be[Qn])}else if(q.isInstancedMesh)qt.renderInstances(He,gn,q.count);else if(J.isInstancedBufferGeometry){let jn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Be=Math.min(J.instanceCount,jn);qt.renderInstances(He,gn,Be)}else qt.render(He,gn)};function K0(R,F,J,X){C!==null&&R.isNodeMaterial&&C.setObject(X,R),Ge===!0&&ee.setState(R,J,!1),R.transparent===!0&&R.side===cn&&R.forceSinglePass===!1?(R.side=xi,R.needsUpdate=!0,Cl(R,F,X),R.side=no,R.needsUpdate=!0,Cl(R,F,X),R.side=cn):Cl(R,F,X)}this.compile=function(R,F,J=null){J===null&&(J=R),C!==null&&C.renderStart(R,F,J),M=Q.get(J),M.init(F),b.push(M),J.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),R!==J&&R.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),C!==null&&C.updateLights(M.state.lightsArray),ft=this.localClippingEnabled,Ge=ee.init(this.clippingPlanes,ft),Ge===!0&&ee.setGlobalState(this.clippingPlanes,F),C!==null&&ve.render(M.state.shadowsArray,J,F);let X=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Me=q.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){let we=Me[Fe];K0(we,J,F,q),X.add(we)}else K0(Me,J,F,q),X.add(Me)}),M=b.pop(),C!==null&&C.renderEnd(),X},this.compileAsync=function(R,F,J=null){let X=this.compile(R,F,J);return new Promise(q=>{function Me(){if(X.forEach(function(Fe){let ze=Le.get(Fe).currentProgram;(ze===void 0||ze.isReady())&&X.delete(Fe)}),X.size===0){q(R);return}setTimeout(Me,10)}be.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Hd=null;function K_(R){Hd&&Hd(R)}function $0(){po.stop()}function j0(){po.start()}let po=new ev;po.setAnimationLoop(K_),typeof self<"u"&&po.setContext(self),this.setAnimationLoop=function(R){Hd=R,le.setAnimationLoop(R),R===null?po.stop():po.start()},le.addEventListener("sessionstart",$0),le.addEventListener("sessionend",j0),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;C!==null&&C.renderStart(R,F);let J=le.enabled===!0&&le.isPresenting===!0,X=N!==null&&(G===null||J)&&N.begin(P,G);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,F,G),M=Q.get(R,b.length),M.init(F),M.state.textureUnits=Ue.getTextureUnits(),b.push(M),Ze.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ie.setFromArrayCamera(F):ce.setFromProjectionMatrix(Ze,Qi,F.reversedDepth),ft=this.localClippingEnabled,Ge=ee.init(this.clippingPlanes,ft),A=se.get(R,y.length),A.init(),y.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Fe=P.xr.getDepthSensingMesh();Fe!==null&&Vd(Fe,F,-1/0,P.sortObjects)}Vd(R,F,0,P.sortObjects),A.finish(),C!==null&&C.updateLights(M.state.lightsArray),P.sortObjects===!0&&A.sort(Se,ke),wi=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,wi&&Oe.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&ee.beginShadows();let q=M.state.shadowsArray;if(ve.render(q,R,F),Ge===!0&&ee.endShadows(),(X&&N.hasRenderPass())===!1){let Fe=A.opaque,we=A.transmissive;if(M.setupLights(),F.isArrayCamera){let ze=F.cameras;if(we.length>0)for(let Je=0,st=ze.length;Je<st;Je++){let bt=ze[Je];eg(Fe,we,R,bt)}wi&&Oe.render(R);for(let Je=0,st=ze.length;Je<st;Je++){let bt=ze[Je];Q0(A,R,bt,bt.viewport)}}else we.length>0&&eg(Fe,we,R,F),wi&&Oe.render(R),Q0(A,R,F)}G!==null&&U===0&&(Ue.updateMultisampleRenderTarget(G),Ue.updateRenderTargetMipmap(G)),X&&N.end(P),R.isScene===!0&&R.onAfterRender(P,R,F),Ae.resetDefaultState(),B=-1,W=null,b.pop(),b.length>0?(M=b[b.length-1],Ue.setTextureUnits(M.state.textureUnits),Ge===!0&&ee.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,C!==null&&C.renderEnd()};function Vd(R,F,J,X){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Fe=F.isArrayCamera?Ie:ce;if(!R.frustumCulled||R.intersectsFrustum(Fe)){X&&_n.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ze);let we=re.update(R),ze=R.material;ze.visible&&A.push(R,we,ze,J,_n.z,null,F)}}else if(R.isMesh||R.isLine||R.isPoints){let Fe=F.isArrayCamera?Ie:ce;if(!R.frustumCulled||R.intersectsFrustum(Fe)){let we=re.update(R),ze=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),_n.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),_n.copy(we.boundingSphere.center)),_n.applyMatrix4(R.matrixWorld).applyMatrix4(Ze)),Array.isArray(ze)){let Je=we.groups;for(let st=0,bt=Je.length;st<bt;st++){let He=Je[st],xt=ze[He.materialIndex];xt&&xt.visible&&A.push(R,we,xt,J,_n.z,He,F)}}else ze.visible&&A.push(R,we,ze,J,_n.z,null,F)}}}let Me=R.children;for(let Fe=0,we=Me.length;Fe<we;Fe++)Vd(Me[Fe],F,J,X)}function Q0(R,F,J,X){let{opaque:q,transmissive:Me,transparent:Fe}=R;M.setupLightsView(J),Ge===!0&&ee.setGlobalState(P.clippingPlanes,J),X&&ne.viewport(oe.copy(X)),q.length>0&&vf(q,F,J),Me.length>0&&vf(Me,F,J),Fe.length>0&&vf(Fe,F,J),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function eg(R,F,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let He=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new mi(1,1,{generateMipmaps:!0,type:He?xs:Li,minFilter:ms,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Me=M.state.transmissionRenderTarget[X.id],Fe=X.viewport||oe;Me.setSize(Fe.z*P.transmissionResolutionScale,Fe.w*P.transmissionResolutionScale);let we=P.getRenderTarget(),ze=P.getActiveCubeFace(),Je=P.getActiveMipmapLevel();P.setRenderTarget(Me),P.getClearColor($),pe=P.getClearAlpha(),pe<1&&P.setClearColor(16777215,.5),P.clear(),wi&&Oe.render(J);let st=P.toneMapping;P.toneMapping=Ys;let bt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),Ge===!0&&ee.setGlobalState(P.clippingPlanes,X),vf(R,J,X),Ue.updateMultisampleRenderTarget(Me),Ue.updateRenderTargetMipmap(Me),be.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let xt=0,gn=F.length;xt<gn;xt++){let $t=F[xt],{object:qt,geometry:jn,material:Be,group:fi}=$t;if(Be.side===cn&&qt.layers.test(X.layers)){let Lt=Be.side;Be.side=xi,Be.needsUpdate=!0,tg(qt,J,X,jn,Be,fi),Be.side=Lt,Be.needsUpdate=!0,He=!0}}He===!0&&(Ue.updateMultisampleRenderTarget(Me),Ue.updateRenderTargetMipmap(Me))}P.setRenderTarget(we,ze,Je),P.setClearColor($,pe),bt!==void 0&&(X.viewport=bt),P.toneMapping=st}function vf(R,F,J){let X=F.isScene===!0?F.overrideMaterial:null;for(let q=0,Me=R.length;q<Me;q++){let Fe=R[q],{object:we,geometry:ze,group:Je}=Fe,st=Fe.material;st.allowOverride===!0&&X!==null&&(st=X),we.layers.test(J.layers)&&tg(we,F,J,ze,st,Je)}}function tg(R,F,J,X,q,Me){C!==null&&q.isNodeMaterial&&C.setObject(R,q),R.onBeforeRender(P,F,J,X,q,Me),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(P,F,J,X,R,Me),q.transparent===!0&&q.side===cn&&q.forceSinglePass===!1?(q.side=xi,q.needsUpdate=!0,P.renderBufferDirect(J,F,X,q,R,Me),q.side=no,q.needsUpdate=!0,P.renderBufferDirect(J,F,X,q,R,Me),q.side=cn):P.renderBufferDirect(J,F,X,q,R,Me),R.onAfterRender(P,F,J,X,q,Me)}function ng(R){let F=0;for(let J of R)J.texture!==null&&F++;return F}function Cl(R,F,J){F.isScene!==!0&&(F=Vn);let X=Le.get(R),q=M.state.lights,Me=M.state.shadowsArray,Fe=q.state.version,we=ie.getParameters(R,q.state,Me,F,J,M.state.lightProbeGridArray),ze=ie.getProgramCacheKey(we),Je=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let st=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;X.envMap=z.get(R.envMap||X.environment,st),X.envMapRotation=X.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",ht),Je=new Map,X.programs=Je,X.programVariants=new Map);let bt=Je.get(ze);if(bt!==void 0){if(X.currentProgram===bt&&X.lightsStateVersion===Fe)return sg(R,we),bt}else we.uniforms=ie.getUniforms(R),C!==null&&R.isNodeMaterial&&C.build(R,J,we),R.onBeforeCompile(we,P),bt=ie.acquireProgram(we,ze),Je.set(ze,bt),X.uniforms=we.uniforms;let He=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=ee.uniform),sg(R,we),X.needsLights=e2(R),X.lightsStateVersion=Fe,X.needsLights&&(He.ambientLightColor.value=q.state.ambient,He.sunLights.value=q.state.sun,He.sunLightShadows.value=q.state.sunShadow,He.directionalLights.value=q.state.directional,He.directionalLightShadows.value=q.state.directionalShadow,He.spotLights.value=q.state.spot,He.spotLightShadows.value=q.state.spotShadow,He.rectAreaLights.value=q.state.rectArea,He.ltc_1.value=q.state.rectAreaLTC1,He.ltc_2.value=q.state.rectAreaLTC2,He.pointLights.value=q.state.point,He.pointLightShadows.value=q.state.pointShadow,He.hemisphereLights.value=q.state.hemi,He.sunShadowMatrix.value=q.state.sunShadowMatrix,He.sunShadowCascade.value=q.state.sunShadowCascade,He.directionalShadowMatrix.value=q.state.directionalShadowMatrix,He.spotLightMatrix.value=q.state.spotLightMatrix,He.spotLightMap.value=q.state.spotLightMap,He.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=ng(M.state.lightProbeGridArray),X.currentProgram=bt,X.uniformsList=null,bt}function $_(R,F,J,X,q){let Me=Le.get(R),Fe=Me.currentProgram.id+","+X+","+q,we=Me.programVariants.get(Fe);return we===void 0?(we=Cl(R,F,J),Me.programVariants.set(Fe,we)):(Me.currentProgram=we,Me.uniformsList=null,Me.outputColorSpace=X,Me.toneMapping=q),we}function ig(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=sl.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function sg(R,F){let J=Le.get(R);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function j_(R,F,J,X,q){F.isScene!==!0&&(F=Vn),Ue.resetTextureUnits();let Me=F.fog,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,we=G===null?P.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:St.workingColorSpace,ze=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Je=z.get(X.envMap||Fe,ze),st=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,bt=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),He=!!J.morphAttributes.position,xt=!!J.morphAttributes.normal,gn=!!J.morphAttributes.color,$t=Ys;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&($t=P.toneMapping);let qt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,jn=qt!==void 0?qt.length:0,Be=Le.get(X),fi=M.state.lights;if(Ge===!0&&(ft===!0||R!==W)){let tn=R===W&&X.id===B;ee.setState(X,R,tn)}let Lt=!1,mo=!1;X.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==fi.state.version||q.isBatchedMesh&&Be.batching===!1||!q.isBatchedMesh&&Be.batching===!0||q.isBatchedMesh&&Be.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Be.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Be.instancing===!1||!q.isInstancedMesh&&Be.instancing===!0||q.isSkinnedMesh&&Be.skinning===!1||!q.isSkinnedMesh&&Be.skinning===!0||q.isInstancedMesh&&Be.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Be.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Be.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Be.instancingMorph===!1&&q.morphTexture!==null||Be.envMap!==Je||X.fog===!0&&Be.fog!==Me||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ee.numPlanes||Be.numIntersection!==ee.numIntersection)||Be.vertexAlphas!==st||Be.vertexTangents!==bt||Be.morphTargets!==He||Be.morphNormals!==xt||Be.morphColors!==gn||Be.morphTargetsCount!==jn||Be.numLightProbeGrids!==ng(M.state.lightProbeGridArray)?Lt=!0:(Be.outputColorSpace!==we||Be.toneMapping!==$t)&&(mo=!0):(Lt=!0,Be.__version=X.version);let Qn=Be.currentProgram;(Lt===!0||mo===!0)&&(Qn=mo===!0?$_(X,F,q,we,$t):Cl(X,F,q),C&&X.isNodeMaterial&&C.onUpdateProgram(X,Qn,Be));let _f=!1,Dr=!1,go=!1,Et=Qn.getUniforms(),Nn=Be.uniforms;if(ne.useProgram(Qn.program)&&(_f=!0,Dr=!0,go=!0),X.id!==B&&(B=X.id,Dr=!0),_f||W!==R){ne.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Et.setValue(D,"projectionMatrix",R.projectionMatrix),Et.setValue(D,"viewMatrix",R.matrixWorldInverse);let Cn=Et.map.cameraPosition;Cn!==void 0&&Cn.setValue(D,hn.setFromMatrixPosition(R.matrixWorld)),Te.logarithmicDepthBuffer&&Et.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Et.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,Dr=!0,go=!0)}if(Be.needsLights&&(fi.state.sunShadowMap.length>0&&Et.setValue(D,"sunShadowMap",fi.state.sunShadowMap,Ue),fi.state.directionalShadowMap.length>0&&Et.setValue(D,"directionalShadowMap",fi.state.directionalShadowMap,Ue),fi.state.spotShadowMap.length>0&&Et.setValue(D,"spotShadowMap",fi.state.spotShadowMap,Ue),fi.state.pointShadowMap.length>0&&Et.setValue(D,"pointShadowMap",fi.state.pointShadowMap,Ue)),q.isSkinnedMesh){Et.setOptional(D,q,"bindMatrix"),Et.setOptional(D,q,"bindMatrixInverse");let tn=q.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Et.setValue(D,"boneTexture",tn.boneTexture,Ue))}q.isBatchedMesh&&(Et.setOptional(D,q,"batchingTexture"),Et.setValue(D,"batchingTexture",q._matricesTexture,Ue),Et.setOptional(D,q,"batchingIdTexture"),Et.setValue(D,"batchingIdTexture",q._indirectTexture,Ue),Et.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&Et.setValue(D,"batchingColorTexture",q._colorsTexture,Ue));let os=J.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&O.update(q,J,Qn),(Dr||Be.receiveShadow!==q.receiveShadow)&&(Be.receiveShadow=q.receiveShadow,Et.setValue(D,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(Nn.envMapIntensity.value=F.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=iA()),Dr){if(Et.setValue(D,"toneMappingExposure",P.toneMappingExposure),Be.needsLights&&Q_(Nn,go),Me&&X.fog===!0&&me.refreshFogUniforms(Nn,Me),me.refreshMaterialUniforms(Nn,X,j,Y,M.state.transmissionRenderTarget[R.id]),Be.needsLights&&Be.numLightProbeGrids>0){let tn=_,Cn=0;for(let Rs of M.state.lightProbeGridArray)Rs.texture!==null&&(tn.textures[Cn]=Rs.texture,tn.min[Cn]=Rs.boundingBox.min,tn.max[Cn]=Rs.boundingBox.max,tn.resolution[Cn]=Rs.resolution,tn.intensity[Cn]=Rs.intensity,Cn++);for(let Rs in tn)tn[Rs].length=Cn;Nn.probesSH.value=tn.textures,Nn.probesMin.value=tn.min,Nn.probesMax.value=tn.max,Nn.probesResolution.value=tn.resolution,Nn.probesIntensity.value=tn.intensity}sl.upload(D,ig(Be),Nn,Ue)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(sl.upload(D,ig(Be),Nn,Ue),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Et.setValue(D,"center",q.center),Et.setValue(D,"modelViewMatrix",q.modelViewMatrix),Et.setValue(D,"normalMatrix",q.normalMatrix),Et.setValue(D,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let tn=X.uniformsGroups;for(let Cn=0,Rs=tn.length;Cn<Rs;Cn++){let og=tn[Cn];Re.update(og,Qn),Re.bind(og,Qn)}}return Qn}function Q_(R,F){R.ambientLightColor.needsUpdate=F,R.sunLights.needsUpdate=F,R.sunLightShadows.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function e2(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,F,J){let X=Le.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Le.get(R.texture).__webglTexture=F,Le.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,F){let J=Le.get(R);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,J=0){G=R,k=F,U=J;let X=null,q=!1,Me=!1;if(R){let we=Le.get(R);if(we.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(D.FRAMEBUFFER,we.__webglFramebuffer),oe.copy(R.viewport),ue.copy(R.scissor),qe=R.scissorTest,ne.viewport(oe),ne.scissor(ue),ne.setScissorTest(qe),B=-1;return}else if(we.__webglFramebuffer===void 0)Ue.setupRenderTarget(R);else if(we.__hasExternalTextures)Ue.rebindTextures(R,Le.get(R.texture).__webglTexture,Le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let st=R.depthTexture;if(we.__boundDepthTexture!==st){if(st!==null&&Le.has(st)&&(R.width!==st.image.width||R.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(R)}}let ze=R.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Me=!0);let Je=Le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[F])?X=Je[F][J]:X=Je[F],q=!0):R.samples>0&&Ue.useMultisampledRTT(R)===!1?X=Le.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?X=Je[J]:X=Je,oe.copy(R.viewport),ue.copy(R.scissor),qe=R.scissorTest}else oe.copy(K).multiplyScalar(j).round(),ue.copy(fe).multiplyScalar(j).round(),qe=Ee;if(J!==0&&(X=w),ne.bindFramebuffer(D.FRAMEBUFFER,X)&&ne.drawBuffers(R,X),ne.viewport(oe),ne.scissor(ue),ne.setScissorTest(qe),q){let we=Le.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,we.__webglTexture,J)}else if(Me){let we=F;for(let ze=0;ze<R.textures.length;ze++){let Je=Le.get(R.textures[ze]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ze,Je.__webglTexture,J,we)}}else if(R!==null&&J!==0){let we=Le.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,we.__webglTexture,J)}B=-1};function rg(R){let F=Le.get(R);return(F.__readFormat!==R.format||F.__readType!==R.type)&&(F.__readFormat=R.format,F.__readType=R.type,F.__formatReadable=Te.textureFormatReadable(R.format),F.__typeReadable=Te.textureTypeReadable(R.type)),F}this.readRenderTargetPixels=function(R,F,J,X,q,Me,Fe,we=0){if(!(R&&R.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),Array.isArray(ze)&&(ze=ze[0]),ze){let Je=ne.getBoundFramebuffer(D.READ_FRAMEBUFFER);ne.bindFramebuffer(D.READ_FRAMEBUFFER,ze);try{let st=R.textures[we],bt=st.format,He=st.type;R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+we);let xt=rg(st);if(xt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-X&&J>=0&&J<=R.height-q&&D.readPixels(F,J,X,q,ge.convert(bt),ge.convert(He),Me)}finally{ne.bindFramebuffer(D.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,F,J,X,q,Me,Fe,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),Array.isArray(ze)&&(ze=ze[0]),ze)if(F>=0&&F<=R.width-X&&J>=0&&J<=R.height-q){let Je=ne.getBoundFramebuffer(D.READ_FRAMEBUFFER);ne.bindFramebuffer(D.READ_FRAMEBUFFER,ze);let st=R.textures[we],bt=st.format,He=st.type;R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+we);let xt=rg(st);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gn=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,gn),D.bufferData(D.PIXEL_PACK_BUFFER,Me.byteLength,D.STREAM_READ),D.readPixels(F,J,X,q,ge.convert(bt),ge.convert(He),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ne.bindFramebuffer(D.READ_FRAMEBUFFER,Je);let $t=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await wy(D,$t,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,gn),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Me),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(gn),D.deleteSync($t),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,F=null,J=0){let X=Math.pow(2,-J),q=Math.floor(R.image.width*X),Me=Math.floor(R.image.height*X),Fe=F!==null?F.x:0,we=F!==null?F.y:0;Ue.setTexture2D(R,0),ne.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,Fe,we,q,Me),ne.unbindTexture()},this.copyTextureToTexture=function(R,F,J=null,X=null,q=0,Me=0){let Fe,we,ze,Je,st,bt,He,xt,gn,$t=R.isCompressedTexture?R.mipmaps[Me]:R.image;if(J!==null)Fe=J.max.x-J.min.x,we=J.max.y-J.min.y,ze=J.isBox3?J.max.z-J.min.z:1,Je=J.min.x,st=J.min.y,bt=J.isBox3?J.min.z:0;else{let Et=Math.pow(2,-q);Fe=Math.floor(R.width*Et),we=Math.floor(R.height*Et),R.isDataArrayTexture?ze=$t.depth:R.isData3DTexture?ze=Math.floor($t.depth*Et):ze=1,Je=0,st=0,bt=0}X!==null?(He=X.x,xt=X.y,gn=X.z):(He=0,xt=0,gn=0);let qt=ge.convert(F.format),jn=ge.convert(F.type),Be;F.isData3DTexture?(Ue.setTexture3D(F,0),Be=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ue.setTexture2DArray(F,0),Be=D.TEXTURE_2D_ARRAY):(Ue.setTexture2D(F,0),Be=D.TEXTURE_2D),ne.activeTexture(D.TEXTURE0),ne.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),ne.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ne.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let fi=ne.getParameter(D.UNPACK_ROW_LENGTH),Lt=ne.getParameter(D.UNPACK_IMAGE_HEIGHT),mo=ne.getParameter(D.UNPACK_SKIP_PIXELS),Qn=ne.getParameter(D.UNPACK_SKIP_ROWS),_f=ne.getParameter(D.UNPACK_SKIP_IMAGES);ne.pixelStorei(D.UNPACK_ROW_LENGTH,$t.width),ne.pixelStorei(D.UNPACK_IMAGE_HEIGHT,$t.height),ne.pixelStorei(D.UNPACK_SKIP_PIXELS,Je),ne.pixelStorei(D.UNPACK_SKIP_ROWS,st),ne.pixelStorei(D.UNPACK_SKIP_IMAGES,bt);let Dr=R.isDataArrayTexture||R.isData3DTexture,go=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let Et=Le.get(R),Nn=Le.get(F),os=Le.get(Et.__renderTarget),tn=Le.get(Nn.__renderTarget);ne.bindFramebuffer(D.READ_FRAMEBUFFER,os.__webglFramebuffer),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let Cn=0;Cn<ze;Cn++)Dr&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(R).__webglTexture,q,bt+Cn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(F).__webglTexture,Me,gn+Cn)),D.blitFramebuffer(Je,st,Je+Fe,st+we,He,xt,He+Fe,xt+we,D.DEPTH_BUFFER_BIT,D.NEAREST);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Le.has(R)){let Et=Le.get(R),Nn=Le.get(F);ne.bindFramebuffer(D.READ_FRAMEBUFFER,E),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,L);for(let os=0;os<ze;os++)Dr?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.__webglTexture,q,bt+os):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Et.__webglTexture,q),go?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nn.__webglTexture,Me,gn+os):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nn.__webglTexture,Me),q!==0?D.blitFramebuffer(Je,st,Je+Fe,st+we,He,xt,He+Fe,xt+we,D.COLOR_BUFFER_BIT,D.NEAREST):go?D.copyTexSubImage3D(Be,Me,He,xt,gn+os,Je,st,Fe,we):D.copyTexSubImage2D(Be,Me,He,xt,Je,st,Fe,we);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else go?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Be,Me,He,xt,gn,Fe,we,ze,qt,jn,$t.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Be,Me,He,xt,gn,$t.width,$t.height,ze,qt,$t.data):D.texSubImage3D(Be,Me,He,xt,gn,Fe,we,ze,qt,jn,$t):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Me,He,xt,Fe,we,qt,jn,$t.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Me,He,xt,$t.width,$t.height,qt,$t.data):D.texSubImage2D(D.TEXTURE_2D,Me,He,xt,Fe,we,qt,jn,$t);ne.pixelStorei(D.UNPACK_ROW_LENGTH,fi),ne.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Lt),ne.pixelStorei(D.UNPACK_SKIP_PIXELS,mo),ne.pixelStorei(D.UNPACK_SKIP_ROWS,Qn),ne.pixelStorei(D.UNPACK_SKIP_IMAGES,_f),Me===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&D.generateMipmap(Be),ne.unbindTexture()},this.initRenderTarget=function(R){Le.get(R).__webglFramebuffer===void 0&&Ue.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ue.setTextureCube(R,0):R.isData3DTexture?Ue.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ue.setTexture2DArray(R,0):Ue.setTexture2D(R,0),ne.unbindTexture()},this.resetState=function(){k=0,U=0,G=null,ne.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var{sin:ro,cos:fd,PI:$s,min:n0,max:JI,hypot:sA,atan2:KI,abs:rA}=Math,Ht={dodge:16724040,back:3538938,pop:12675327,jump:16762409,safe:4063152};function Mr(n){return n.back||n.reflected||n.ball||n.hatch||n.paper?Ht.back:n.mail?n.mail==="phish"?Ht.safe:n.mail==="gold"?Ht.jump:n.mail==="urgent"?Ht.dodge:Ht.pop:n.ring||n.wave?Ht.jump:n.hp?Ht.pop:Ht.dodge}function hv(n,e){e.ribbon=n(64,256,(t,i,s)=>{let r=t.createLinearGradient(0,s,0,0);r.addColorStop(0,"#ffffffe0"),r.addColorStop(.7,"#ffffff90"),r.addColorStop(1,"#ffffff00"),t.fillStyle=r,t.fillRect(0,0,6,s),t.fillRect(i-6,0,6,s),t.globalAlpha=.34,t.fillRect(6,0,i-12,s),t.globalAlpha=.9,t.lineWidth=9,t.strokeStyle=r;for(let o=34;o<s;o+=62)t.beginPath(),t.moveTo(14,o+22),t.lineTo(i/2,o),t.lineTo(i-14,o+22),t.stroke()}),e.spot=n(256,256,t=>{t.beginPath(),t.arc(128,128,121,0,2*$s),t.fillStyle="#ffffff5c",t.fill(),t.lineWidth=11,t.strokeStyle="#fff",t.stroke(),t.lineWidth=7;for(let i=0;i<4;i++)t.save(),t.translate(128,128),t.rotate(i*$s/2),t.beginPath(),t.moveTo(0,-112),t.lineTo(0,-72),t.stroke(),t.restore()}),e.puddle=n(256,256,t=>{t.translate(128,128),t.fillStyle="#35bfff8c",t.strokeStyle="#d8fbffd0",t.lineWidth=6,t.beginPath();for(let i=0;i<=40;i++){let s=i*$s/20,r=99+15*ro(s*3)+9*ro(s*5+1);t.lineTo(fd(s)*r,ro(s)*r)}t.closePath(),t.fill(),t.stroke(),t.fillStyle="#f2ffffb8";for(let i=0;i<17;i++){let s=i*2.4,r=22+i*4;t.beginPath(),t.arc(fd(s)*r,ro(s)*r,3+i%4*2,0,2*$s),t.fill()}}),e.sheet=n(96,128,(t,i,s)=>{t.fillStyle="#fffdf0",t.fillRect(0,0,i,s),t.fillStyle="#40507a",t.fillRect(10,12,50,8);for(let r=32;r<116;r+=12)t.fillRect(10,r,r%24?74:58,4)}),e.page=n(128,128,t=>{t.fillStyle="#fffdf0",t.strokeStyle="#26304f",t.lineWidth=5,t.fillRect(18,5,92,118),t.strokeRect(18,5,92,118),t.fillStyle="#ff4a63",t.fillRect(30,18,44,9),t.fillStyle="#7f8bb0";for(let i=38;i<110;i+=13)t.fillRect(30,i,i%2?66:50,6)}),["ASAP","TODO","BY EOD","P1","\xD712","FYI","EPIC"].forEach((t,i)=>{e["task"+i]=n(192,192,s=>{let r=i===6;s.translate(96,96),s.rotate([-.09,.07,-.04,.1,-.07,.05,-.03][i]),s.fillStyle="#1b1230",s.fillRect(-84,-80,168,162),s.fillStyle=r?"#c58bff":["#ffe14d","#ffb3d9","#9af0ff"][i%3],s.fillRect(-77,-73,154,148),s.fillStyle="#00000024",s.fillRect(-77,-73,154,24),s.beginPath(),s.moveTo(77,75),s.lineTo(40,75),s.lineTo(77,38),s.fill(),s.textAlign="center",s.fillStyle="#1b1230",s.font=(r?70:62)+"px Impactful",s.fillText(t,0,26,138),s.fillRect(-52,42,74,7),s.fillRect(-52,56,48,7)})}),e.tennis=n(128,128,t=>{t.beginPath(),t.arc(64,64,57,0,2*$s),t.fillStyle="#d6f02c",t.fill(),t.save(),t.clip(),t.beginPath(),t.arc(46,46,62,0,2*$s),t.lineWidth=0,t.fillStyle="#ecff62",t.fill(),t.strokeStyle="#fbffe6",t.lineWidth=9;for(let i of[-14,142])t.beginPath(),t.arc(i,64,52,0,2*$s),t.stroke();t.restore(),t.beginPath(),t.arc(64,64,57,0,2*$s),t.strokeStyle="#4b5a10",t.lineWidth=6,t.stroke()})}var i0=n=>new At({transparent:!0,depthWrite:!1,...n}),oA=()=>new wt(1,1).rotateX(-$s/2);function hd(n,e,t,i=1,s={}){let r=new je(oA(),i0({map:e,color:t,opacity:i,...s}));return n.add(r),r}function uv(n){let e=new ut;return e.lanes=[],e.sync=(t,i,s)=>{let r=(i.wind>0&&i.preview||[]).map(c=>({a:c.a||0,bend:i.move==="saucers"&&c.a}));for(;e.lanes.length<r.length;)e.lanes.push(hd(e,n.ribbon,16777215,.8,{side:cn}));let o=1-(i.wind/i.delay||0),a=i.target?sA(i.target.x-i.x,i.target.z-i.z)+3.4:9;e.lanes.forEach((c,f)=>{let h=r[f];if(c.visible=!!h,!h)return;let u=i.aim+h.a,d=(i.target?.y||0)-i.y,m=a*n0(1,.25+o*2.4),l=i.x+ro(u)*(m/2+.4),x=i.z-fd(u)*(m/2+.4);c.position.set(l,i.y+.06+d*n0(1,m/2/a),x),c.rotation.set(Math.atan2(d,a),-u,0,"YXZ"),c.scale.set(.34,1,m);let p=rA((t.p.x-i.x)*fd(u)+(t.p.z-i.z)*ro(u)),g=p>.37;c.material.color.setHex(i.locked?h.bend?16777215:g?Ht.safe:Ht.dodge:16753198),c.material.opacity=i.locked?.95:.4+.3*o})},e}function dv(n){let e=new ut,t=hd(e,n.spot,Ht.dodge,.8),i=hd(e,n.ring,16773296,1);return e.sync=(s,r)=>{let o=n0(1,s.age/s.travel);e.position.set(s.tx,s.ty+.055,s.tz),t.scale.setScalar(s.r*2),t.material.opacity=(s.doomed?.5:.22)+.4*o+.1*ro(r*24),t.rotation.y=r*1.3,t.material.color.setHex(s.doomed?Ht.dodge:Ht.safe),i.material.color.setHex(s.doomed?16773296:Ht.safe),i.position.y=.02,i.scale.setScalar(s.r*2*(2.3-1.2*o)),i.material.opacity=.4+.6*o},e}function pv(n){let e=new ut,t=new je(new Gt(1,1,.42,72,1,!0),i0({color:Ht.jump,side:cn,opacity:.55,blending:mt})),i=new je(new es(1,.02,6,80).rotateX($s/2),i0({color:16774336})),s=hd(e,n.ring,Ht.jump,.9);return e.add(t,i),e.sync=(r,o)=>{e.position.set(r.x,r.y,r.z),t.scale.set(r.r,1,r.r),t.position.y=.21,i.scale.set(r.r,1,r.r),i.position.y=.42,s.scale.setScalar(r.r*2.29),s.position.y=.035;let a=r.doomed?Ht.jump:Ht.safe;t.material.color.setHex(a),s.material.color.setHex(a),t.material.opacity=(r.doomed?.42:.2)+.14*ro(o*30)},e}var s0=n=>"#"+n.toString(16).padStart(6,"0"),{sin:ud,cos:mv,PI:Fi,min:r0,max:aA,hypot:lA}=Math;function gv(n,e,t){let i=e.getContext("2d"),{p:s,room:r}=n,o=81/aA(r.w,r.h);i.clearRect(0,0,256,256),i.save(),i.translate(128,128),i.beginPath(),i.arc(0,0,120,0,Fi*2),i.fillStyle="#050b20c7",i.fill(),i.strokeStyle="#95cedbc2",i.lineWidth=3,i.stroke(),i.clip(),i.rotate(-s.a),i.scale(o,o),i.strokeStyle="#ddddee",i.lineWidth=2/o,i.fillStyle="#111735c9",i.fillRect(-r.w,-r.h,2*r.w,2*r.h),i.strokeRect(-r.w,-r.h,2*r.w,2*r.h),i.beginPath(),i.rect(-r.w,-r.h,2*r.w,2*r.h),i.clip();for(let a of r.terrain)i.fillStyle=a.style==="post"?"#bbcbdd":a.style==="ramp"?"#87accd":"#5c668d",i.fillRect(a.x-a.rx,a.z-a.rz,2*a.rx,2*a.rz);for(let a of[...r.pads,...r.prizes])a.wait||(i.fillStyle=a.wait===void 0?"#5cffff":"#ffca3a",i.beginPath(),i.arc(a.x,a.z,5.25/o,0,2*Fi),i.fill());i.beginPath(),i.moveTo(s.x,s.z),i.arc(s.x,s.z,22,-Fi/2+s.a-t,-Fi/2+s.a+t),i.closePath(),i.fillStyle="#4dfcff35",i.fill(),i.fillStyle="rgba(255,42,70,"+(.37+.15*ud(14*n.time))+")";for(let a of n.foes.flatMap(c=>c.zones))i.save(),i.translate(a.x,a.z),a.r?(i.beginPath(),i.arc(0,0,a.r,0,Fi*2),i.fill()):(i.rotate(a.a),i.fillRect(-a.w/2,-a.d/2,a.w,a.d)),i.restore();for(let a of r.blocks)a.hp?(i.fillStyle="#adc2d3",i.fillRect(a.x-a.r,a.z-a.r,2*a.r,2*a.r)):a.drop&&(i.fillStyle=a.loot?"#51fbff":"#67ff80",i.fillRect(a.x-.21,a.z-.56,.42,1.12),i.fillRect(a.x-.56,a.z-.21,1.12,.42));for(let a of n.shots)if(!(a.gone||a.fake)){if(i.fillStyle=i.strokeStyle=a.disc?a.reflected?"#67fff5":"#ffb330":s0(Mr(a)),a.ring){i.lineWidth=5/o,i.beginPath(),i.arc(a.x,a.z,a.r,0,2*Fi),i.stroke();continue}a.lob&&(i.lineWidth=3/o,i.beginPath(),i.arc(a.tx,a.tz,a.r,0,2*Fi),i.stroke()),i.beginPath(),i.arc(a.x,a.z,(a.disc?7:a.mail?6:4.7)/o,0,2*Fi),i.fill()}if(n.jesse){let{x:a,z:c,mark:f}=n.jesse;f&&(i.beginPath(),i.arc(f.x,f.z,f.r,0,2*Fi),i.fillStyle="#f73590aa",i.fill(),i.strokeStyle="#ff98da",i.lineWidth=2/o,i.stroke()),i.save(),i.translate(a,c),i.rotate(s.a),va(i,0,0,10.5/o),i.restore()}for(let a of n.living)i.save(),i.translate(a.x,a.z),i.rotate(s.a+Fi/4),i.fillStyle="#fa173e",i.strokeStyle="#ffe398",i.lineWidth=2/o,i.fillRect(-.7,-.7,1.4,1.4),i.strokeRect(-.7,-.7,1.4,1.4),i.restore();i.translate(s.x,s.z),i.rotate(s.a),i.fillStyle="#80ffff",i.strokeStyle="#061226",i.lineWidth=3/o,i.beginPath(),i.moveTo(0,-1.07),i.lineTo(.81,.92),i.lineTo(0,.63),i.lineTo(-.81,.92),i.closePath(),i.stroke(),i.fill(),i.restore()}function xv(n,e){if(e.hidden=!n.rush&&!n.focus&&!n.result,e.hidden)return;let t=e.getContext("2d"),i=n.result==="win",s=i?r0(1,n.slow*2):n.focus?n.focus/.49:ud(n.rush/.235*Fi);if(t.clearRect(0,0,960,540),s<=0)return;t.save(),t.translate(480,270);let r=t.createRadialGradient(0,0,64,0,0,520);r.addColorStop(.28,"#00000000"),r.addColorStop(1,i?"#fa800e88":"#00bbde6c"),t.globalAlpha=s,t.fillStyle=r,t.fillRect(-480,-270,960,540);for(let o=0;o<43;o++){t.rotate(2.4);let a=(o*.727+n.time*3.1)%1,c=(.56+a*.5)*r0(480/(.001+Math.abs(mv((o+1)*2.4))),270/(.001+Math.abs(ud((o+1)*2.4))));t.globalAlpha=s*(.71-.51*a),t.fillStyle=o%3?"#fffadd":i?"#ffe247":"#44ffff",t.beginPath(),t.moveTo(c,0),t.lineTo(c+270,2+o%7),t.lineTo(c+320,-1-o%4),t.closePath(),t.fill()}t.restore()}function yv(n,e,t){let i=e.getContext("2d"),{p:s}=n;if(i.clearRect(0,0,512,512),!(n.result||n.introTime)){i.save(),i.translate(256,256),i.lineCap="round";for(let r of n.shots){if(r.back||r.reflected||r.fake||r.gone||r.ring||r.mail==="phish"||r.mail==="gold")continue;let o=(r.lob?r.tx:r.x)-s.x,a=(r.lob?r.tz:r.z)-s.z,c=lA(o,a);if(c>11||r.lob&&c>r.r+1.4)continue;let f=Math.atan2(ud(Math.atan2(o,-a)-s.a),mv(Math.atan2(o,-a)-s.a));if(Math.abs(f)<t*.92||!r.homing&&!r.mail&&!r.disc&&!r.lob&&r.vx*o+r.vz*a>0)continue;let h=ma(n,r);if(h&&!h.hit&&!h.aiming)continue;let u=h?.hit?1-r0(1,h.t/1.6):1-c/11,d=.05+.13*u;i.globalAlpha=.35+.65*u,i.lineWidth=6+13*u,i.strokeStyle=h?.hit?s0(Ht.dodge):s0(Mr(r)),i.beginPath(),i.arc(0,0,206,f-Fi/2-d,f-Fi/2+d),i.stroke()}i.restore()}}function cA(n,e){for(let t of[-1,1]){let i=(e-(t>0?.072:0))/.52;if(i<0||i>=1)continue;n.save(),n.globalAlpha=.88*Math.min(1,(1-i)*2.7),n.translate(640+t*320,346+t*38+i*i*74),n.scale(1280/innerWidth,720/innerHeight);let s=Math.min(innerWidth,innerHeight)*(.075+.04*(1-i)**7);n.rotate(t*.32),va(n,0,0,s),n.fillStyle="#ff8ac0";for(let r=0;r<3;r++)n.save(),n.translate((r-1)*s*(1+1.19*i),-s*(1.29+i*1.5+r%2*.47)),n.scale(s*.25,s*.25),n.beginPath(),n.moveTo(0,1),n.bezierCurveTo(-2,-.27,-.54,-1.56,0,-.59),n.bezierCurveTo(.54,-1.56,2,-.27,0,1),n.fill(),n.restore();n.restore()}}function vv(n,e,t){if(t.hidden=!n.denied,n.denied){let f=n.paperStamp?"\u05E4\u05D2 \u05EA\u05D5\u05E7\u05E3":"DENIED";t.textContent!==f&&(t.textContent=f,t.lang=n.paperStamp?"he":"en");let h=n.denied/.57;t.style.transform="translate(-50%,-50%) rotate(-13deg) scale("+(.9+.5*h**8)+")",t.style.opacity=Math.min(.95,3*h)}let i=n.jesse,s=i?.mode==="rest"&&i.hug&&i.t*i.duration<.6;if(e.hidden=!n.impact&&!n.stinger&&!s,e.hidden)return;let r=e.getContext("2d"),o=n.impact/.45,a=1-o;if(r.clearRect(0,0,1280,720),s&&cA(r,i.t*i.duration),n.stinger){let f=n.stinger/.49,h=n.enemyBearing-n.p.a;r.save(),r.translate(640,360),r.rotate(h-1.571),r.globalAlpha=Math.min(1,f*2.7);let u=95+24*f;r.beginPath(),r.arc(0,0,u,-.56,.56),r.lineTo(u+14,0),r.closePath(),r.fillStyle="#e70b36",r.strokeStyle="#480c24",r.lineWidth=4,r.stroke(),r.fill(),r.beginPath(),r.arc(0,0,u-9,-.36,.36),r.strokeStyle="#ff6553",r.lineWidth=4,r.stroke(),r.restore(),r.save(),r.globalAlpha=Math.min(1,2.4*f),r.textAlign="center",r.lineWidth=6,r.strokeStyle="#36061b",r.fillStyle="#ff675f",r.font="italic 38px Impactful";let d=552,m=440+36*(1-f);r.strokeText("\u2212"+n.hitScore,d,m),r.fillText("\u2212"+n.hitScore,d,m),r.restore()}if(!n.impact)return;r.save(),r.translate(640+n.thump*164,353);let c=r.createRadialGradient(0,0,10,0,0,565);c.addColorStop(0,"#fffef5"),c.addColorStop(.6,"#fee08c"),c.addColorStop(1,"#ff5f00"),r.fillStyle=c,r.globalAlpha=.5*o**9,r.fillRect(-840,-520,1680,1040);for(let f=0;f<33;f++){let h=f*2.4,u=170+Math.sin(9*f)*106+a*296;r.save(),r.rotate(h),r.globalAlpha=o*.92,r.fillStyle=f%3?"#fcf5bf":"#53f5ff",r.beginPath(),r.moveTo(u,0),r.lineTo(u+69,-13),r.lineTo(u+35,-3),r.lineTo(u+410,14),r.closePath(),r.fill(),r.restore()}for(let f=0;f<8;f++){r.save(),r.rotate(f*.79),r.globalAlpha=o**.9,r.strokeStyle="#fff6c9",r.lineWidth=2.6,r.beginPath(),r.moveTo(46,0);for(let h=1;h<8;h++){let u=49+h*69,d=Math.sin(h*4+f)*31;r.lineTo(u,d),h%2===1&&(r.lineTo(u+17,d+40),r.lineTo(u+66,d+53),r.moveTo(u,d))}r.stroke(),r.restore()}r.restore()}var{sin:js,cos:fA,min:vi,max:oo,PI:Ko,hypot:_v,random:Sn}=Math,vt={slam:3.3,text:6.4,end:30.4,chase:30.5,boss:32,jump:36.45,out:37.8},hA=n=>n<=0?0:n>=1?1:n*n*(3-2*n),vs=(n,e,t)=>hA((n-e)/(t-e));function uA(n){return .035+2.6*Math.exp(-Math.max(0,n-vt.slam)*1.9)*(n>=vt.slam?1:0)+.5*vs(n,2.7,vt.slam)*(n<vt.slam?1:0)+5*vs(n,vt.jump,vt.jump+.7)**2}var dA=n=>vs(n,vt.end-1.1,vt.chase+.9),o0=n=>{let e=new Image;return e.src="assets/"+n+".webp",e},pA;function a0(){return pA??={cruiser:o0("cruiser"),chair:o0("chair"),station:o0("station")}}function mA(){let n=document.createElement("canvas");n.width=960,n.height=640;let e=n.getContext("2d");e.globalCompositeOperation="lighter";for(let t=0;t<5;t++){let i=120+t*110,s=-.35+.12*t,r=[265,205,318,28,225][t];for(let o=0;o<46;o++){let a=o/45,c=a*1100-70,f=i+s*(c-480)*.5+60*js(a*7+t*2)+(Sn()-.5)*70,h=40+Sn()*120,u=e.createRadialGradient(c,f,0,c,f,h);u.addColorStop(0,"hsla("+(r+Sn()*24)+",85%,55%,.085)"),u.addColorStop(1,"hsla("+r+",85%,30%,0)"),e.fillStyle=u,e.fillRect(c-h,f-h,2*h,2*h)}}return n}function bv(n,{cue:e,done:t,still:i=!1,clock:s=()=>performance.now()}){let r=n.getContext("2d"),{cruiser:o,chair:a,station:c}=a0(),f=mA(),h=s(),u=new Set,d=0,m=0,l=0,x=0,p=!1,g=Array.from({length:900},()=>({x:Sn()*2-1,y:Sn()*2-1,z:Sn(),s:.5+Sn()**4*2.2,c:["#fff","#fff","#cfe4ff","#ffe7b0","#ffc9e6"][Sn()*5|0]})),v=[],S=[],_=(C,w,E,...L)=>{if(w>=E&&!u.has(C))return u.add(C),w<E+.6&&e(...L),!0};function A(){let C=vi(1.5,devicePixelRatio||1),w=Math.round(innerWidth*C),E=Math.round(innerHeight*C),L=vi(1,1700/oo(w,E));(n.width!==Math.round(w*L)||n.height!==Math.round(E*L))&&(n.width=Math.round(w*L),n.height=Math.round(E*L)),d=n.width,m=n.height}function M(C,w,E,L,k){if(E<=0||k<=0)return;let U=r.createRadialGradient(C,w,0,C,w,E);U.addColorStop(0,L),U.addColorStop(1,"transparent"),r.globalAlpha=vi(1,k),r.fillStyle=U,r.fillRect(C-E,w-E,2*E,2*E),r.globalAlpha=1}function y(C,w,E,L="#9fd8ff"){if(E<=.01)return;let k=vi(d,m);r.globalCompositeOperation="lighter",M(C,w,k*.3*E,"#ffffff",E),M(C,w,k*.75,L,.5*E),r.globalAlpha=vi(1,E);let U=r.createLinearGradient(C-d*.7,0,C+d*.7,0);U.addColorStop(0,"transparent"),U.addColorStop(.5,L),U.addColorStop(1,"transparent"),r.fillStyle=U,r.fillRect(C-d*.7,w-k*.004,d*1.4,k*.008),r.fillRect(C-d*.35,w-k*.0015,d*.7,k*.003);for(let[G,B,W]of[[.45,.05,"#6affd0"],[.8,.09,"#ff9b5e"],[1.35,.035,"#8f8bff"],[1.7,.13,"#4fb6ff"]]){let oe=C+(d/2-C)*G,ue=w+(m/2-w)*G;r.globalAlpha=.13*E,r.fillStyle=W,r.beginPath(),r.arc(oe,ue,k*B,0,2*Ko),r.fill()}r.globalAlpha=1,r.globalCompositeOperation="source-over"}function b(C,w,E,L,k=0,U=1){if(!C.complete||!C.naturalWidth)return;r.save(),r.globalAlpha=U,r.translate(w,E),r.rotate(k);let G=L*C.naturalHeight/C.naturalWidth;r.drawImage(C,-L/2,-G/2,L,G),r.restore()}function N(C,w){let E=vi(d,m),L=i?0:uA(C),k=dA(C),U=-k*m*.55,G=i?0:.02*Math.exp(-(C-vt.slam)*5)*(C>=vt.slam)+.007*vs(C,vt.boss,vt.boss+1)*(1-vs(C,vt.jump,vt.jump+.4));r.setTransform(1,0,0,1,0,0),r.globalAlpha=1,r.fillStyle="#02010a",r.fillRect(0,0,d,m),r.translate((Sn()-.5)*G*E,(Sn()-.5)*G*E);let B=i?.6:vs(C,vt.slam-.2,vt.slam+1.6);if(B){let Y=1.25+.012*C;r.globalAlpha=.85*B,r.drawImage(f,d/2-d*Y/2+js(C*.05)*d*.04,m/2-m*Y*.75+U*.4,d*Y,m*Y*1.5),r.globalAlpha=1}let W=d/2,oe=m*.42+U*.6,ue=oo(d,m)*.62;r.lineCap="round";for(let Y of g){Y.z-=L*w*.34,Y.z<=.03&&(Y.z=1,Y.x=Sn()*2-1,Y.y=Sn()*2-1);let j=W+Y.x/Y.z*ue*.8,Se=oe+Y.y/Y.z*ue*.8;if(j<-80||j>d+80||Se<-m||Se>m*2){L>.3&&(Y.z=1);continue}let ke=vi(1,Y.z+vi(.35,L*.055)),K=W+Y.x/ke*ue*.8,fe=oe+Y.y/ke*ue*.8,Ee=1-Y.z;r.globalAlpha=vi(1,(.42+Ee*.9)*(i?1:vi(1,.25+C*.5))*(.8+.2*js(C*3+Y.x*40))),r.strokeStyle=Y.c,r.lineWidth=oo(1,Y.s*(.7+Ee)*E/700),r.beginPath(),r.moveTo(j,Se),r.lineTo(_v(j-K,Se-fe)<1?j+.6:K,fe),r.stroke()}r.globalAlpha=1;let qe=i?1:vs(C,8,15);if(qe){let Y=E*(.24+.05*vs(C,8,34)),j=d*(.86-.05*vs(C,8,34)),Se=m*.2+U*.75;r.globalCompositeOperation="lighter",M(j-Y*.35,Se-Y*.35,Y*1.35,"#4a7dff",.35*qe),r.globalCompositeOperation="source-over",b(c,j,Se,Y,.05*js(C*.1),qe),!i&&C%6.5<.5&&y(j-Y*.18,Se-Y*.2,.4*js(C%6.5/.5*Ko),"#ff5a5a")}if(i)return;let $=C-vt.slam;if($>=0&&$<2.4){r.globalCompositeOperation="lighter";for(let Y=0;Y<3;Y++){let j=$*1.15-Y*.13;j<=0||j>1||(r.globalAlpha=(1-j)**1.5*.9,r.strokeStyle=["#fff3c0","#ffb021","#4fd5ff"][Y],r.lineWidth=E*.03*(1-j)+1,r.beginPath(),r.ellipse(W,m/2,j*d*.85,j*d*.85*.42,-.12,0,2*Ko),r.stroke())}r.globalAlpha=1,r.globalCompositeOperation="source-over",y(W,m/2,Math.exp(-$*2.1),"#ffc861")}if(k>0){let Y=oo(d,m)*1.35,j=m*(1.62-.86*k)+Y,Se=d*.42;r.globalCompositeOperation="lighter",M(Se,j,Y*1.13,"#37a6ff",.9*k),r.globalCompositeOperation="source-over";let ke=r.createRadialGradient(Se-Y*.28,j-Y*.86,Y*.02,Se,j,Y);ke.addColorStop(0,"#7fe0ff"),ke.addColorStop(.16,"#2878c8"),ke.addColorStop(.42,"#142a6b"),ke.addColorStop(1,"#050720"),r.fillStyle=ke,r.beginPath(),r.arc(Se,j,Y,0,2*Ko),r.fill(),r.save(),r.clip(),r.strokeStyle="#cdefff";for(let K=0;K<26;K++){let fe=K/26,Ee=Se+((K*.37+C*.004*(1+fe))%1*2-1)*d*.9,ce=j-Y*.992+fe*fe*E*.5,Ie=d*(.05+.13*(K*7%5)/5)*(1+fe);for(let[Ge,ft]of[[2.6,.05],[1.4,.08],[.6,.13]])r.globalAlpha=ft,r.lineWidth=E*(.006+.014*fe)*Ge,r.beginPath(),r.moveTo(Ee-Ie,ce+E*.006),r.quadraticCurveTo(Ee,ce-E*.012,Ee+Ie,ce+E*.004),r.stroke()}r.restore(),r.globalAlpha=1,r.globalCompositeOperation="lighter",r.strokeStyle="#bff2ff",r.lineWidth=E*.006,r.globalAlpha=.8*k,r.beginPath(),r.arc(Se,j,Y,-Ko*.9,-Ko*.1),r.stroke(),r.globalAlpha=1,r.globalCompositeOperation="source-over"}let pe=(C-vt.chase)/(vt.jump-vt.chase);if(pe>0){let Y=vs(C,vt.jump,vt.jump+.55),j=E*.42*(1-.5*vi(1,pe))*(1-Y*.92),Se=d*(1.12-.78*vi(1,pe)**.8)-Y*d*.2,ke=m*(.12+.42*vi(1,pe)**.9)+js(C*6)*E*.012-Y*m*.13,K=oo(d,m*1.25)*1.12,fe=oo(0,vi(1,(C-vt.boss)/(vt.jump+1.2-vt.boss)))**.8,Ee=d*.97+K*(.5-.8*fe),ce=m*(.52-.32*fe);C>vt.boss&&(r.globalCompositeOperation="lighter",M(Ee+d*.36,ce+E*.2,E*.8,"#23d9ff",.5),r.globalCompositeOperation="source-over",b(o,Ee,ce,K,.02*js(C))),r.globalCompositeOperation="lighter",M(Se+j*.24,ke+j*.3,j*.62,"#ff8a24",.75+.2*js(C*40)),r.globalCompositeOperation="source-over";for(let Ie=0;Ie<2;Ie++)S.push({x:Se+j*.24,y:ke+j*.32,vx:(.25+Sn()*.5)*E,vy:(.1+Sn()*.5)*E,t:.5});if(b(a,Se,ke,j,.12*js(C*5)+Y*.4),C>vt.boss+.5&&C<vt.jump&&Sn()<w*7){let Ie=Se+(Sn()-.5)*E*.5,Ge=ke+(Sn()-.35)*E*.5,ft=Ee-d*.18,Ze=ce+E*.1,hn=_v(Ie-ft,Ge-Ze)||1;v.push({x:ft,y:Ze,vx:(Ie-ft)/hn*E*2.4,vy:(Ge-Ze)/hn*E*2.4,t:hn/E/2.4,end:[Ie,Ge]}),e("pew",.2,.55+Sn()*.25)}y(Se+j*.24,ke+j*.3,.34*(1-Y)+1.2*Y*(1-Y),"#ffb861")}r.globalCompositeOperation="lighter";for(let Y of v){if(Y.t-=w,Y.x+=Y.vx*w,Y.y+=Y.vy*w,Y.t<=0&&!Y.gone){Y.gone=!0;for(let j=0;j<14;j++){let Se=Sn()*2*Ko;S.push({x:Y.x,y:Y.y,vx:fA(Se)*E*.4*Sn(),vy:js(Se)*E*.4*Sn(),t:.45,big:!0})}}if(!Y.gone)for(let[j,Se]of[[.017,"#ff1f3c"],[.006,"#ffe9e2"]])r.strokeStyle=Se,r.lineWidth=E*j,r.beginPath(),r.moveTo(Y.x,Y.y),r.lineTo(Y.x-Y.vx*.04,Y.y-Y.vy*.04),r.stroke()}for(let Y of S)Y.t-=w,Y.x+=Y.vx*w,Y.y+=Y.vy*w,Y.t>0&&M(Y.x,Y.y,E*(Y.big?.03:.022)*Y.t*2,Y.big?"#ffd27a":"#ff7a1e",Y.t*2);r.globalCompositeOperation="source-over";for(let Y of[v,S])for(let j=Y.length;j--;)(Y[j].gone||Y[j].t<=0)&&Y.splice(j,1);let _e=oo($>=0?.95*Math.exp(-$*7):0,vs(C,vt.jump+.4,vt.jump+.85));_e>.01&&(r.setTransform(1,0,0,1,0,0),r.globalAlpha=_e,r.fillStyle="#fff8e6",r.fillRect(0,0,d,m),r.globalAlpha=1)}function P(){if(p)return;let C=(s()-h)/1e3,w=vi(.05,oo(0,C-l));if(l=C,A(),N(C,w),!i){if(_("rise",C,vt.slam-.62,"dash",.5,.55),_("slam",C,vt.slam,"blam",.95,.6),_("slam2",C,vt.slam+.02,"crash",.35,.6),_("chair",C,vt.chase+.1,"launch",.55,.9),_("boss",C,vt.boss,"orbit",.55,.45),_("hyper",C,vt.jump,"dash",.9,.42),_("bang",C,vt.jump+.55,"blam",.7,1.1),C>=vt.out){p=!0,t();return}x=requestAnimationFrame(P)}}let I=()=>{i&&!p&&(A(),N(20,0))};return i?(A(),N(20,0),c.addEventListener("load",I),addEventListener("resize",I)):P(),()=>{p=!0,cancelAnimationFrame(x),removeEventListener("resize",I)}}function al(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new yn;c.morphTargetsRelative=a;let f=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in u.attributes){if(!i.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(u.attributes[l]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in u.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[l].length!==n[0].morphAttributes[l].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+l+'" morph attribute.'),null;o[l]===void 0&&(o[l]=[]),o[l].push(u.morphAttributes[l]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let l;if(t)l=u.index.count;else if(u.attributes.position!==void 0)l=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,l,h),f+=l}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let m=n[d].index;for(let l=0;l<m.count;++l)u.push(m.getX(l)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Sv(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][d]);let l=Sv(m);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(l)}}}return c}function Sv(n){let e,t,i,s=-1,r=0;for(let f=0;f<n.length;++f){let h=n[f];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?zi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new un(o,t,i),c=0;for(let f=0;f<n.length;++f){let h=n[f];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,m=h.count;d<m;d++)for(let l=0;l<t;l++){let x=h.getComponent(d,l);a.setComponent(d+u,l,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var gA=new Float64Array(1),oP=new Int32Array(gA.buffer);var{sin:ts,cos:ll,PI:Zn}=Math;function Mv(n,e){let{cylinder:t,stamp:i,painted:s,lit:r,box:o,glow:a,flat:c,ao:f,pool:h,geo:u,material:d,mesh:m,scene:l,mat:x,maps:p,machines:g,light:v,add:S,color:_,edge:A,black:M,gold:y,ivory:b,blue:N,tint:P,decal:I,slogans:C}=e,{level:w,room:E}=n,{w:L,h:k}=E,U=w===0||w===6,G=w===2,B=P(_,.21),W=P(_,.67),oe=x({map:v,color:_,...S,opacity:.76}),ue=x({map:p[n.data.emblem],alphaTest:.18});for(let ke of E.terrain){if(ke.style!=="post")continue;let{x:K,z:fe,height:Ee,rx:ce}=ke;if(c(h,K,.019,fe,4.1,4.1),U){t(K,Ee/2,fe,.79*ce,Ee,M,!1,.68*ce);for(let Ie=0;Ie<12;Ie++){let Ge=Ie*Zn/6;t(K+ll(Ge)*.74*ce,Ee*.53,fe+ts(Ge)*.74*ce,.055,Ee-.68,Ie%3===0?y:W,Ie%3===0,.042,7)}for(let Ie of[.14,.36,.69,Ee-.89,Ee-.63,Ee-.26])t(K,Ie,fe,ce,.21,W,!1,ce*.94),t(K,Ie+.105,fe,ce,.035,b,!0);t(K,Ee+.13,fe,ce*1.24,.56,M,!1,ce*1.38),t(K,Ee+.14,fe,ce*1.28,.16,_,!0),t(K,(Ee+7.5)/2,fe,.36,7.5-Ee,B)}else if(w===8){o(K,Ee*.5,fe,ce*1.94,Ee,ce*1.94,M);for(let Ie of[-1,1]){for(let Ge=0;Ge<5;Ge++){let ft=.58+Ge*1.02;o(K,ft,fe+Ie*.97*ce,1.76*ce,.955,.06,Ge%2?1916246:3166832),o(K,ft+.26,fe+Ie*(ce+.03),.68,.087,.093,W),o(K,ft+.29,fe+Ie*(ce+.055),.63,.036,.065,b,!0),o(K,ft-.17,fe+Ie*(ce+.01),.61,.23,.041,Ge===4?A:10076103);for(let Ze of[0,1])o(K,ft-.13-.08*Ze,fe+Ie*(ce+.034),Ze?.27:.44,.036,.013,M)}for(let Ge of[-1,1])o(K+Ge*.92*ce,Ee*.5,fe+Ie*.96*ce,.041,Ee-.03,.08,_,!0);I(ue,K+Ie*(ce+.01),3.68,fe,1.36,1.36,Ie*Zn/2)}o(K,Ee-.09,fe,2*ce,.13,2*ce,_,!0);for(let Ie=0;Ie<6;Ie++){let Ge=ts(Ie*1.5+K+fe)*.24;o(K,Ee+.09+Ie*.173,fe,1.14,.155,.85,b,!1,Ge),o(K,Ee+.166+Ie*.173,fe,1.18,.024,.92,Ie%2?A:W,!1,Ge)}}else if(w===4||w===7){for(let Ie of[-1,1])for(let Ge of[-1,1]){let ft=Ge===1?0:Zn/2;t(K+Ie*ce*.77,3.56,fe+Ge*ce*.77,.071,7.12,W);for(let Ze=0;Ze<8;Ze++)o(K+Ie*ts(ft)*ce*.77,.45+.88*Ze,fe+Ie*ll(ft)*ce*.77,Math.hypot(1.54*ce,.89),.051,.051,Ze%2?_:B,!0,ft,Ze%2?.76:-.76)}if(w===4){o(K,1.3,fe,2*ce,2.6,2*ce,M);for(let Ie of[-1,1])for(let Ge of[.66,1.86])for(let ft=0;ft<4;ft++){let Ze=.58-.14*ft;i(ft===1?r:s,new Gt(Ze,Ze,.06,24).rotateX(Zn/2),[3817819,A,1446696,5261147][ft],K,Ge,fe+Ie*(ce+ft*.062))}}}else{t(K,.5*Ee,fe,ce,Ee,w===2?A:M,!1,ce,10);for(let Ie of[.21,.44,2.75,3.09,Ee-.44,Ee-.09])t(K,Ie,fe,ce*1.1,.17,M),t(K,Ie+.012,fe,ce*1.13,.054,_,!0);for(let Ie of[-1,1])if(I(ue,K,1.63,fe+Ie*(ce+.016),ce*1.46,ce*1.46,Ie===1?0:Zn),w===3||w===5||w===9)for(let Ge=0;Ge<11;Ge++)o(K+Ie*(ce+.014),.59+Ge*.174,fe,.034,.078,ce*1.18,Ge%4?_:A,!0),o(K+Ie*ce*.82,.59+Ge*.174,fe+ce*.64,.095,.081,.09,Ge%3?A:b,!0)}a(_,K,3.17,fe,2.53,.48)}let qe=w===1?4.63:4.96,$=-k*.69,pe=new ut;l.add(pe),pe.position.set(0,qe,$);let _e=d({color:y,emissive:8406551,flatShading:!0}),Y=x({color:b});function j(ke,K,fe=0,Ee=0,ce=0){return m(K,u(ke),fe,Ee,ce,pe)}function Se(ke,K,fe){return j(new es(ke,K,8,48),fe)}if(w===0){j(new Gt(1.14,1.04,.55,16),_e,0,-.29);for(let ke of[-.55,-.07])Se(1.11,.058,Y).rotation.x=Zn/2;for(let ke=0;ke<10;ke++){let K=ke*Zn/5,fe=ke%2?.64:1.12;j(new $r(.46,fe,4),_e,ts(K)*1.134,fe*.5-.12,ll(K)*1.134).rotation.y=K,j(new $a(.115),Y,ts(K)*1.13,fe-.07,ll(K)*1.13),j(new $a(.166),x({color:16719984}),ts(K)*1.14,-.3,ll(K)*1.14)}pe.rotation.x=.21}else if(w===1)j(new Gt(1.72,1.72,.14,48),_e),j(new qs(1.73,48),x({map:p.planet,side:cn}),0,.079).rotation.x=-Zn/2,Se(2.03,.031,Y).rotation.x=Zn/2,Se(2.24,.023,x({color:N})).rotation.x=1.29,j(new Sc(.29,1),_e,2.04),pe.rotation.x=.47;else if(w===3||w===7){let ke=j(new wc(1,32,16),w===3?_e:Y);ke.scale.y=w===3?1.33:1;for(let K=0;K<3;K++)Se(1.53+K*.23,.032,x({color:K===1?A:_})).rotation.set(1.22,.6,K*Zn/3)}else if(w===8){let ke=x({color:529197}),K=x({color:_});j(new Gt(1.41,1.41,.23,48).rotateX(Zn/2),ke),Se(1.41,.092,_e),Se(1.56,.026,K);for(let Ze=0;Ze<12;Ze++){let hn=Ze*Zn/6;j(new Ct(Ze%3?.063:.13,Ze%3?.15:.26,.03),Ze%3?Y:K,1.18*ts(hn),1.18*ll(hn),.136).rotation.z=-hn}let fe=(Ze,hn,_n,Vn)=>j(new Ct(hn,Ze,.04).translate(0,Ze*.5-.09,0),_n,0,0,Vn),Ee=fe(.81,.14,Y,.18),ce=fe(1.16,.094,K,.23),Ie=fe(1.39,.037,x({color:16730692}),.28);j(new Gt(.121,.121,.09,20).rotateX(Zn/2),_e,0,0,.31);let Ge=0,ft=0;g.push(Ze=>{Ge+=Math.max(0,Ze-ft)*(n.host.enraged?2:1),ft=Ze,K.color.set(n.host.enraged?16736399:_),Ee.rotation.z=-Zn*(9+Ge/60)/6,ce.rotation.z=-Zn*Ge/30,Ie.rotation.z=-Zn*Ge*2})}else Se(1.39,.094,_e),Se(1.58,.028,Y),j(new qs(1.38,48),x({color:M})),j(new wt(2.24,2.24),ue,0,0,.05);if(a(_,0,0,0,5.84,.38,pe),g.push(ke=>{pe.position.y=qe+.17*ts(ke*1.9),pe.rotation.y=w===0||w===1||w===3||w===7?ke*.61:.38*ts(ke*1.41),pe.rotation.z=.132*ts(ke*1.32)}),!G)for(let ke of[-1,1]){let K=ke*k*.48;o(0,6.76,K,1.85*L,.48,.67,M),o(0,6.52,K,1.85*L,.072,.74,A,!0);for(let fe=-3;fe<=3;fe++){let Ee=fe*L*.244;t(Ee,6.23,K,.37,.55,M,!1,.26),t(Ee,5.99,K,.345,.097,_,!0),I(oe,Ee,5.97,K+.33,2.74,2.74),c(h,Ee,.018,K,5.73,4.2)}}if(w===4)for(let ke of[-1,1])for(let K=0;K<11;K++){let fe=ke*(2.56+K*.52),Ee=m(x({color:K%3===0?A:_}),u(new Ct(.34,1,.22)),fe,2.36,-8.6);g.push(ce=>{let Ie=.37+(1+ts(K*.81+ce*7))*(.46+n.host.pulse*2.52);Ee.scale.y=Ie,Ee.position.y=1.4+Ie/2})}if(w===5||w===3)for(let ke of[-1,1]){let K=ke*(w===3?6.66:4.21);o(K,5.21,0,.45,.41,k*1.8,M),o(K,5,0,.46,.073,k*1.8,_,!0);for(let fe=0;fe<5;fe++){let Ee=k*(fe-2)*.335;t(K,4.66,Ee,.029,.79,b);let ce=new Zt(new Xt({map:p[w===5?5:2],transparent:!0,depthWrite:!1}));l.add(ce),e.surface.push(ce.material),ce.position.set(K,3.93,Ee),ce.scale.setScalar(1.07),g.push(Ie=>{ce.material.rotation=.14*ts(Ie*2+fe)})}}for(let ke of[-1,1]){let K=ke*(L-.49);o(K,3.97,0,.15,1.04,8,M),I(C[ke<0?0:1],K-ke*.085,3.97,0,7.68,.92,-ke*Zn/2)}}var{PI:_s,sin:l0,cos:xA,abs:uP,max:c0,min:yA}=Math,vA=[["GAL   /   OFFICE OF GAL","APPEALS  \u2191  ALSO GAL"],["END OF THE WORLD","NO ROUND TRIPS"],["PHUKET   /   FIGHT CLUB","BREAD IS A BANNED SUBSTANCE"],["INFERENCE LAB","COST PER EGG   $50,000"],["DANIEL   /   LIVE","FEAT. DANIEL ON DRUMS"],["RIBEYE CONTROL","PASSPORTS OPEN AT THE COW"],["TERMINAL 1A","ECONOMY  \u2193  SEE OTHER PLANE"],["LUX OPEN","11 \u2013 0   /   STILL WARMING UP"],["ROOM 09   /   QUICK SYNC","SLIDE 1 OF 614   /   WELCOME"],["MODEL WEIGHTS   /   DO NOT SIT","CONTEXT WINDOW   \u2191   SEA VIEW"]];function wv(n,{scene:e,mat:t,maps:i,canvas:s,surface:r,machines:o,shadows:a}){let{room:c,data:f}=n,{w:h,h:u}=c,{color:d,base:m}=f,l=n.level,x=["#fc52bd","#04a7e1","#df1832","#25dace","#ff2172","#f22645","#bd4a68","#53d1fa","#fd8a45","#2fe6e0"][l],p="#5bffff",g="#fff4c4",v="#ffae30",S="#0c0c22",_=(Z,D)=>new $e(Z).multiplyScalar(D),A=new Map,M=(Z={})=>{let D=new Ac(Z);return r.push(D),D},y=M({vertexColors:!0,flatShading:!0}),b=t({vertexColors:!0});e.add(new Vo(13820415,14990335,1.41));let N=new to(16772570,2.21);N.position.set(6,13,9),e.add(N);let P=new to(d,1.64);P.position.set(-7,4,-5),e.add(P);let I=new _r(16755298,0,5.25);e.add(I),o.push(Z=>{let D=n.p;I.position.set(D.x+l0(D.a)*.9,D.y+.7,D.z-xA(D.a)*.9),I.intensity=c0(0,1-10*(Z-n.shotAt))*6});let C=Z=>(r.push(Z),Z);function w(Z,D,ye,be,Te,ne=e){let Qe=new je(D,Z);return ne.add(Qe),Qe.position.set(ye,be,Te),Qe}function E(Z,D,ye,be,Te,ne,Qe=0){D.rotateY(Qe),D.translate(be,Te,ne);let Le=new $e(ye),Ue=D.attributes.position,z=new un(new Float32Array(3*Ue.count),3);for(let T=0;T<Ue.count;T++)z.setXYZ(T,Le.r,Le.g,Le.b);D.setAttribute("color",z),A.has(Z)||A.set(Z,[]),A.get(Z).push(D)}function L(Z,D,ye,be,Te,ne,Qe,Le=!1,Ue=0,z=0){E(Le?b:y,new Ct(be,Te,ne).rotateZ(z),Qe,Z,D,ye,Ue)}function k(Z,D,ye,be,Te,ne,Qe=!1,Le=be,Ue=16){E(Qe?b:y,new Gt(Le,be,Te,Ue),ne,Z,D,ye)}function U(Z,D,ye,be,Te,ne,Qe=0){E(Z,new wt(Te,ne).rotateX(-_s/2),16777215,D,ye,be,Qe)}function G(Z,D,ye,be,Te,ne,Qe=0){E(Z,new wt(Te,ne),16777215,D,ye,be,Qe)}let B={transparent:!0,depthWrite:!1,blending:mt},W=s(128,128,Z=>{let D=Z.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"#ffffffff"),D.addColorStop(.29,"#ffffff73"),D.addColorStop(.62,"#ffffff22"),D.addColorStop(1,"#ffffff00"),Z.fillStyle=D,Z.fillRect(0,0,128,128)}),oe=new Map;function ue(Z,D,ye,be,Te,ne=.6,Qe=e){let Le=Z+":"+ne;if(!oe.has(Le)){let z=new Xt({map:W,color:Z,opacity:ne,...B});r.push(z),oe.set(Le,z)}let Ue=new Zt(oe.get(Le));return Ue.position.set(D,ye,be),Ue.scale.setScalar(Te),Qe.add(Ue),Ue}let qe=t({map:W,color:d,...B,opacity:.55}),$=t({map:a,transparent:!0,opacity:.91,depthWrite:!1}),pe=t({map:W,color:p,...B,opacity:.7}),_e=s(512,512,(Z,D)=>{Z.fillStyle=S,Z.fillRect(0,0,D,D);for(let ye=0;ye<4;ye++)for(let be=0;be<4;be++){let Te=ye*128,ne=be*128;Z.fillStyle=m,Z.fillRect(Te+1,ne+1,126,126),Z.fillStyle=(ye+be)%2?"#b9b5fa1a":"#15123738",Z.fillRect(Te+1,ne+1,126,126),Z.fillStyle="#fafaff40",Z.fillRect(Te+2,ne+2,124,2),Z.fillRect(Te+2,ne+2,2,124),Z.fillStyle="#00002175",Z.fillRect(Te+2,ne+123,124,3);for(let Qe=0;Qe<12;Qe++)Z.fillRect(Te+8+Qe*9,ne+106,5,5);Z.fillStyle=d+"60";for(let Qe of[8,116])for(let Le of[8,116])Z.fillRect(Te+Qe,ne+Le,4,4)}});_e.wrapS=_e.wrapT=gr,_e.anisotropy=8;let Y=M({map:_e}),j=s(512,256,Z=>{let D=Z.createLinearGradient(0,0,0,256);D.addColorStop(0,"#09091d"),D.addColorStop(.3,m),D.addColorStop(.75,"#131426"),D.addColorStop(1,"#000211"),Z.fillStyle=D,Z.fillRect(0,0,512,256),Z.lineWidth=6,Z.strokeStyle=S,Z.strokeRect(4,2,504,252),Z.strokeStyle=d+"72",Z.lineWidth=2,Z.strokeRect(24,38,464,184);for(let Te=0;Te<2;Te++){let ne=Te*398+30;Z.fillStyle="#000519",Z.fillRect(ne,48,55,148);for(let Qe=0;Qe<8;Qe++)Z.fillStyle="#384364",Z.fillRect(ne+2,53+Qe*18,51,8),Z.fillStyle="#73779c",Z.fillRect(ne+2,53+Qe*18,51,2)}for(let Te of[102,389])for(let ne of[51,169])Z.fillStyle="#737290",Z.fillRect(Te,ne,14,14);Z.fillStyle=d,Z.fillRect(29,14,451,5),Z.fillStyle=x,Z.fillRect(25,228,462,6),Z.save(),Z.translate(256,128);for(let Te=0;Te<4;Te++)Z.rotate(_s/2),Z.fillStyle=d+"70",Z.fillRect(-64,-64,105,4);let ye=i[f.emblem],be=ye.image;Z.drawImage(be,be.width*ye.offset.x,be.height*(1-ye.offset.y-ye.repeat.y),be.width*ye.repeat.x,be.height*ye.repeat.y,-52,-52,104,104),Z.restore()});j.wrapS=gr,j.anisotropy=4;let Se=M({map:j}),ke=s(256,512,(Z,D,ye)=>{Z.fillStyle="#13152a",Z.fillRect(0,0,D,ye);for(let be of[6,231]){Z.fillStyle=d,Z.fillRect(be,0,19,ye),Z.fillStyle=S;for(let Te=0;Te<512;Te+=32)Z.fillRect(be,Te,19,9)}for(let be=8;be<ye;be+=32)Z.fillStyle="#343249",Z.fillRect(33,be,190,8);for(let be=0;be<3;be++)Z.strokeStyle=be===1?"#fffdd1":d,Z.lineWidth=16,Z.beginPath(),Z.moveTo(63,be*153+125),Z.lineTo(128,be*153+66),Z.lineTo(193,be*153+125),Z.stroke()});ke.anisotropy=8;let K=t({map:ke});function fe(Z){let D=s(768,110,(ye,be,Te)=>{ye.fillStyle="#08091b",ye.fillRect(0,0,be,Te),ye.fillStyle=x,ye.fillRect(0,0,be,6),ye.fillRect(0,104,be,6),ye.font="67px Display",ye.textAlign="center",ye.fillStyle=g,ye.fillText(Z,384,79,705),ye.fillStyle=d;for(let ne of[7,748])ye.fillRect(ne,17,13,76)});return D.anisotropy=4,t({map:D})}let Ee=vA[l].map(fe);for(let Z of c.terrain){let{x:D,z:ye,rx:be,rz:Te,height:ne,style:Qe}=Z,Le=be*2,Ue=Te*2;if(U($,D,.006,ye,Le*1.83+1.5,Ue*1.83+1.5),Qe==="post")continue;let z=new Ct(Le,ne,Ue),T=z.attributes.position,V=z.attributes.uv;for(let se=0;se<T.count;se++){let Q=xo(Z,D+T.getX(se),ye+T.getZ(se));T.setY(se,T.getY(se)>0?c0(.002,Q):0);let ee=Math.floor(se/4);V.setX(se,V.getX(se)*c0(1,Math.round((ee<2?Ue:Le)/2.48)))}z.computeVertexNormals(),E(Se,z,16777215,D,0,ye);let re=new wt(Le+.012,Ue+.012).rotateX(-_s/2),ie=re.attributes.position,me=re.attributes.uv;for(let se=0;se<ie.count;se++){let Q=me.getX(se),ee=me.getY(se);ie.setY(se,xo(Z,D+ie.getX(se),ye+ie.getZ(se))+.009),Qe==="deck"?me.setXY(se,Q*Le/4,ee*Ue/4):Z.az>0?me.setXY(se,1-Q,1-ee):Z.ax&&me.setXY(se,ee,Z.ax>0?Q:1-Q)}if(re.computeVertexNormals(),E(Qe==="deck"?Y:K,re,16777215,D,0,ye),Qe!=="ramp"){for(let se of[-1,1]){for(let[Q,ee,ve]of[[ne-.12,.14,S],[ne-.057,.054,d],[.068,.048,x]])L(D,Q,ye+se*Te,Le+.045,ee,.035,ve,!0),L(D+se*be,Q,ye,.035,ee,Ue+.045,ve,!0);L(D,ne+.024,ye+se*(Te-.108),Le-.13,.018,.038,d,!0),L(D+se*(be-.108),ne+.024,ye,.038,.018,Ue-.13,d,!0),Ue>7&&Math.sign(D)!==se&&G(Ee[D<0?1:0],D+se*(be+.028),.68,ye,4.45,.61,se*_s/2)}Le>=5&&ye!==0&&G(Ee[ye>0?1:0],D,ne*.51,ye-Math.sign(ye)*(Te+.031),yA(Le-.6,5.2),.64,ye<0?0:_s)}}let ce=s(384,384,Z=>{Z.translate(192,192);for(let[D,ye,be]of[[182,8,p],[166,15,"#187dab"],[141,4,g]])Z.beginPath(),Z.arc(0,0,D,0,2*_s),Z.lineWidth=ye,Z.strokeStyle=be,Z.stroke();for(let D=0;D<4;D++){Z.rotate(_s/2),Z.lineWidth=15,Z.strokeStyle=p;for(let ye of[84,120])Z.beginPath(),Z.moveTo(-46,ye-35),Z.lineTo(0,ye),Z.lineTo(46,ye-35),Z.stroke()}}),Ie=t({map:ce,alphaTest:.4}),Ge=t({color:p,...B}),ft=C(new es(.858,.018,5,32).rotateX(_s/2));for(let{x:Z,z:D}of c.pads){k(Z,.035,D,1,.07,S),k(Z,.047,D,1.018,.028,p,!0),U(Ie,Z,.076,D,1.97,1.97),U(pe,Z,.081,D,3.6,3.6);let ye=w(Ge,ft,Z,.2,D);ue(p,Z,.18,D,1.97,.58),o.push(be=>{let Te=be*1.32%1;ye.position.y=.12+.46*Te,ye.scale.setScalar(1-.32*Te),Ge.opacity=.81*(1-Te)})}let Ze=s(192,192,(Z,D,ye)=>{Z.fillStyle=S,Z.beginPath(),Z.arc(96,96,92,0,2*_s),Z.fill(),Z.lineWidth=8,Z.strokeStyle=v,Z.stroke(),Z.fillStyle=g,Z.textAlign="center",Z.font="96px Impactful",Z.fillText("2\xD7",96,136)}),hn=C(new qs(.435,32)),_n=t({map:Ze}),Vn=C(new Gt(.46,.46,.125,24).rotateX(_s/2)),wi=M({color:v,emissive:8139778,flatShading:!0});for(let Z of c.prizes){let{x:D,z:ye,y:be}=Z,Te=new ut;e.add(Te),Te.position.set(D,0,ye),w(wi,Vn,0,0,0,Te);for(let ne of[-1,1])w(_n,hn,0,0,.067*ne,Te).rotation.y=ne<0?_s:0;ue(v,0,0,0,2.66,.67,Te),U(qe,D,be+.032,ye,2.2,2.2),o.push(ne=>{Te.visible=!Z.wait&&Math.hypot(D-n.host.x,ye-n.host.z)>1.25,Te.position.y=be+.87+.128*l0(ne*3.82+D),Te.rotation.y=ne*2.14+D,Te.rotation.z=.145*l0(3*ne)})}Mv(n,{surface:r,cylinder:k,stamp:E,painted:y,lit:b,box:L,glow:ue,flat:U,ao:$,pool:qe,geo:C,material:M,mesh:w,scene:e,mat:t,maps:i,machines:o,light:W,add:B,color:d,edge:x,black:S,gold:v,ivory:g,blue:p,tint:_,decal:G,label:fe,slogans:Ee});for(let[Z,D]of A){let ye=C(al(D));w(Z,ye,0,0,0);for(let be of D)be.dispose()}}var{sin:pP,cos:mP,PI:gP,max:Tv,atan2:_A,hypot:bA}=Math,f0={elad:1.045,daniel:1.021,amir:1.199};function Av(n,e){e.cone=n(128,256,t=>{let i=t.createLinearGradient(0,0,0,256);i.addColorStop(0,"#ffffffe6"),i.addColorStop(.5,"#ffffff55"),i.addColorStop(1,"#ffffff00");for(let[s,r]of[[1,.4],[.72,.5],[.42,.6]])t.globalAlpha=r,t.fillStyle=i,t.beginPath(),t.moveTo(64-7*s,0),t.lineTo(64+7*s,0),t.lineTo(64+62*s,256),t.lineTo(64-62*s,256),t.fill()}),e.carpet=n(128,384,t=>{t.fillStyle="#b3142c",t.fillRect(0,0,128,384),t.fillStyle="#ca2038";for(let i=0;i<384;i+=16)for(let s=i/16%2*16;s<128;s+=32)t.fillRect(s,i,8,8);t.fillStyle="#6e0a1e";for(let i of[0,120])t.fillRect(i,0,8,384);t.fillStyle="#f2be4d";for(let i of[10,112])t.fillRect(i,0,6,384);t.fillStyle="#fff0b8";for(let i=6;i<384;i+=24)for(let s of[11,113])t.fillRect(s,i,4,8)}),e.carpetroll=n(192,64,t=>{t.fillStyle="#4d0716",t.fillRect(0,0,192,64);let i=t.createLinearGradient(0,0,0,64);i.addColorStop(0,"#e0364c"),i.addColorStop(.35,"#c21b34"),i.addColorStop(1,"#5c0a1c"),t.fillStyle=i,t.fillRect(3,3,186,58),t.fillStyle="#ffffff2e",t.fillRect(3,12,186,7),t.fillStyle="#5c0a1c";for(let s=30;s<166;s+=16)t.fillRect(s,30,8,6);t.fillStyle="#f2be4d";for(let s of[14,170])t.fillRect(s,3,8,58)}),e.bill=n(128,768,t=>{t.fillStyle="#fffdf2",t.fillRect(0,0,128,768),t.fillStyle="#d8d2c0",t.fillRect(0,0,4,768),t.fillRect(124,0,4,768);let i=["truffle","more truffle","bread","air","water","wet water","wagyu","side of wagyu","view","chair","fork","2nd fork","napkin","regret","service","service of","the service"];t.fillStyle="#2b2438",t.font="700 15px Display";for(let s=26,r=0;s<760;s+=24,r++)t.textAlign="left",t.fillText(i[r%i.length],11,s,66),t.textAlign="right",t.fillStyle=r%5===4?"#d11b3c":"#2b2438",t.fillText(97+r*r*31%880+".-",118,s,42),t.fillStyle="#2b2438"}),e.billroll=n(128,56,t=>{t.fillStyle="#8d8797",t.fillRect(0,0,128,56);let i=t.createLinearGradient(0,0,0,56);i.addColorStop(0,"#fff"),i.addColorStop(.5,"#f4efe0"),i.addColorStop(1,"#a59fae"),t.fillStyle=i,t.fillRect(3,3,122,50),t.fillStyle="#2b2438";for(let s=12;s<48;s+=12)t.fillRect(12,s,46+s%7*4,4),t.fillStyle="#d11b3c",t.fillRect(92,s,22,4),t.fillStyle="#2b2438"}),e.scan=n(256,64,t=>{let i=t.createLinearGradient(0,0,0,64);i.addColorStop(0,"#ffffff00"),i.addColorStop(.8,"#ffffffaa"),i.addColorStop(.9,"#fff"),i.addColorStop(1,"#ffffff00"),t.fillStyle=i,t.fillRect(0,0,256,64),t.globalCompositeOperation="destination-out",t.fillStyle="#000";for(let s=0;s<256;s+=16)t.fillRect(s,0,2,52)})}function Ev(n,{put:e,flat:t,plate:i,maps:s,clouds:r,rendered:o,wanted:a,scene:c}){for(let f of n.set){if(f.mote){r.add(f);continue}let h=n.cast[f.id]??={};if(f.flat){let m=o.get(h);if(m||(m=new ut,c.add(m),o.set(h,m),m.map=t(m,s[f.flat].clone(),f.color??16777215,1),m.map.material.map.needsUpdate=!0,f.add&&(m.map.material.blending=mt)),a.add(h),m.position.set(f.x,f.y,f.z),m.map.scale.set(f.w,Tv(.001,f.d),1),m.map.material.opacity=f.alpha??1,m.map.renderOrder=f.order??0,f.print){let l=m.map.material.map;l.repeat.y=f.print,l.offset.y=1-f.print}continue}if(f.rope){let m=o.get(h),l=7;if(!m){m=new ut,c.add(m),o.set(h,m);for(let p=0;p<l;p++)m.add(new je(new Ct(1,f.width,f.width),new At({color:f.color})))}a.add(h);let x=p=>{let g=p/l;return[0,1,2].map(v=>f.from[v]+(f.to[v]-f.from[v])*g-(v===1?4*g*(1-g)*f.sag:0))};m.children.forEach((p,g)=>{let v=x(g),S=x(g+1),_=S[0]-v[0],A=S[1]-v[1];p.position.set((v[0]+S[0])/2,(v[1]+S[1])/2,(v[2]+S[2])/2),p.scale.x=bA(_,A)*1.04,p.rotation.z=_A(A,_)});continue}if(f.key.startsWith("plate:")&&!s[f.key]){let[,m,l]=f.key.split(":");s[f.key]=i(m,l)}let d=e(h,f.key,f.y,f.w,{ground:!!f.shadow,rot:f.rot||0,alpha:f.alpha??1});d.position.set(f.x,0,f.z),d.s.scale.set(f.w,Tv(.001,f.h),1),d.s.renderOrder=f.order??0,f.add&&!d.lit&&(d.lit=!0,d.s.material.blending=mt,d.s.material.alphaTest=0),Array.isArray(f.tint)?d.s.material.color.setRGB(...f.tint):f.tint!==void 0&&d.s.material.color.setHex(f.tint),d.sh&&d.sh.scale.set(Math.abs(f.w)*.98*f.shadow,Math.abs(f.w)*.24*f.shadow,1)}}var{sin:Yc,cos:Pv,PI:cl,floor:Rv,min:Zc,max:SA,hypot:h0,atan2:MA}=Math,bs=192,u0=8,Lv=5,Cv=420,wA={flame:0,blast:1,zap:2,dust:3},TA={glint:0,cloud:1,smoke:2,streak:3,pixel:4,ring:5,note:6,flare:7};function zv(n){let e=document.createElement("canvas");e.width=bs*u0,e.height=bs*Lv;let t=e.getContext("2d");t.drawImage(n,0,0,bs*u0,bs*4);let i=(o,a)=>{t.save(),t.translate(o*bs+bs/2,4.5*bs),t.beginPath(),t.rect(-bs/2+2,-bs/2+2,bs-4,bs-4),t.clip(),a(),t.restore()},s=(o,a)=>{let c=t.createRadialGradient(0,0,0,0,0,o);a.forEach(([f,h])=>c.addColorStop(f,h)),t.fillStyle=c,t.fillRect(-o,-o,2*o,2*o)};i(0,()=>s(90,[[0,"#fff"],[.16,"#ffffffcc"],[.45,"#ffffff44"],[1,"#ffffff00"]]));for(let o of[1,2])i(o,()=>{let a=document.createElement("canvas");a.width=a.height=46;let c=a.getContext("2d");for(let f=0;f<22;f++){let h=f*2.4+o,u=2.9*Math.sqrt(f),d=9.4-f*.19;c.fillStyle=f%3?"#ffffff40":o>1?"#c9c2dc55":"#ffffff55",c.beginPath(),c.arc(23+Pv(h)*u,23+Yc(h)*u,d,0,2*cl),c.fill()}t.imageSmoothingEnabled=!1,t.drawImage(a,-92,-92,184,184)});i(3,()=>{let o=t.createLinearGradient(-90,0,90,0);o.addColorStop(0,"#ffffff00"),o.addColorStop(.75,"#fff"),o.addColorStop(1,"#ffffffaa"),t.fillStyle=o,t.beginPath(),t.moveTo(-90,0),t.lineTo(66,-44),t.lineTo(90,0),t.lineTo(66,44),t.fill()}),i(4,()=>{t.fillStyle="#fff",t.fillRect(-88,-88,176,176)}),i(5,()=>{t.strokeStyle="#fff",t.lineWidth=13,t.beginPath(),t.arc(0,0,78,0,2*cl),t.stroke()}),i(6,()=>{t.fillStyle="#fff",t.strokeStyle="#1c0b26",t.lineWidth=12;for(let o of["stroke","fill"])t.beginPath(),t.ellipse(-28,48,30,22,-.4,0,2*cl),t.rect(-6,-66,13,112),t.moveTo(7,-66),t.quadraticCurveTo(58,-48,40,4),t.quadraticCurveTo(38,-24,7,-30),t[o]()}),i(7,()=>{s(48,[[0,"#fff"],[1,"#ffffff00"]]),t.fillStyle="#fff";for(let o=0;o<4;o++)t.rotate(cl/2),t.beginPath(),t.moveTo(-9,0),t.lineTo(0,-91),t.lineTo(9,0),t.fill();t.rotate(cl/4);for(let o=0;o<4;o++)t.rotate(cl/2),t.beginPath(),t.moveTo(-6,0),t.lineTo(0,-44),t.lineTo(6,0),t.fill()});let r=new yr(e);return r.generateMipmaps=!0,r.minFilter=ms,r.magFilter=bn,r}function Iv(n,e){let t=new Pc,i=new wt(1,1);t.index=i.index,t.setAttribute("position",i.attributes.position),t.setAttribute("uv",i.attributes.uv);let s=(u,d)=>{let m=new Ka(new Float32Array(Cv*d),d);return m.setUsage(Fm),t.setAttribute(u,m),m},r=s("at",3),o=s("how",4),a=s("what",3),c=s("tint",3),f=new Pi({uniforms:{map:{value:n}},transparent:!0,depthWrite:!1,blending:mu,blendSrc:gu,blendDst:zc,vertexShader:`attribute vec3 at,what,tint;attribute vec4 how;varying vec2 u;varying vec4 c;varying float add;
  void main(){
   vec4 m=viewMatrix*vec4(at,1.);float s=sin(how.z),k=cos(how.z);vec2 p=position.xy*how.xy;
   m.xy+=vec2(p.x*k-p.y*s,p.x*s+p.y*k);gl_Position=projectionMatrix*m;
   u=vec2((what.x+uv.x*.98+.01)/${u0}.,1.-(what.y+1.-(uv.y*.98+.01))/${Lv}.);
   // Nothing is allowed to fill your eye.
   c=vec4(tint,how.w*smoothstep(.2,1.1,-m.z));add=what.z;
  }`,fragmentShader:`uniform sampler2D map;varying vec2 u;varying vec4 c;varying float add;
  void main(){vec4 t=texture2D(map,u);float a=t.a*c.a;if(a<.004)discard;gl_FragColor=vec4(t.rgb*c.rgb*a,a*(1.-add));}`}),h=new je(t,f);return h.frustumCulled=!1,h.renderOrder=e,h.visible=!1,{mesh:h,geo:t,list:[],write(){let u=this.list,d=Zc(Cv,u.length);if(h.visible=d>0,t.instanceCount=d,!!d){u.sort((m,l)=>l.far-m.far);for(let m=0;m<d;m++){let l=u[m];r.setXYZ(m,l.x,l.y,l.z),o.setXYZW(m,l.w,l.h,l.rot,l.alpha),a.setXYZ(m,l.col,l.row,l.add),c.setXYZ(m,(l.color>>16&255)/255*l.lit,(l.color>>8&255)/255*l.lit,(l.color&255)/255*l.lit)}for(let m of[r,o,a,c])m.clearUpdateRanges(),m.addUpdateRange(0,d*m.itemSize),m.needsUpdate=!0;u.length=0}}}}function Dv(n,e){let t=Iv(e,.5),i=Iv(e,3.5);n.add(t.mesh,i.mesh);let s={x:0,z:0,a:0},r=99;return{begin(o,a){s=o,r=a?h0(a.x-o.x,a.z-o.z)+.02:99},add(o){if(o.wait>0)return;let a=o.life?1-o.ttl/o.life:0,c=wA[o.mote],f,h=4,u=1;if(c!==void 0){h=c;let g=o.mote==="flame"||o.mote==="zap";f=g?Rv((o.seed||0)+(o.clock??o.life-o.ttl)*(o.fps||14))%8:Zc(7,Rv(a*8)),g&&(u=Zc(1,(1-a)*5))}else f=TA[o.mote]??0,u=o.mote==="smoke"||o.mote==="cloud"?Zc(1,a*7)*(1-a)**.8:o.mote==="glint"||o.mote==="flare"||o.mote==="ring"?1-a:Zc(1,(1-a)*3);let d=o.w??o.size,m=o.h??o.size,l=o.rot||0;if(o.long){let g=o.vx*Pv(s.a)+o.vz*Yc(s.a);l=MA(o.vy,g),d=o.size*2+o.long*h0(g,o.vy)*1.5}o.flip&&(m*=SA(.12,Math.abs(Yc((o.life-o.ttl)*o.flip)))),o.wave&&o.add&&(u*=.6+.4*Yc(o.ttl*17*o.wave));let x=h0(o.x-s.x,o.z-s.z);((o.layer??(x>r?-1:1))<0?t:i).list.push({x:o.x+(o.wave?.09*Yc(o.ttl*o.wave*2.4):0),y:o.y,z:o.z,w:o.mirror?-d:d,h:m,rot:l,alpha:(o.alpha??1)*u,col:f,row:h,add:o.add||0,color:o.color??16777215,lit:o.lit||1,far:x})},end(){t.write(),i.write()},dispose(){for(let o of[t,i])o.geo.dispose(),o.mesh.material.dispose(),n.remove(o.mesh)}}}var{hypot:Nv,min:Jc,max:AA,sin:EA,PI:SP}=Math,Kc=130;function kv(n,e){e.road=n(64,64,(t,i,s)=>{t.fillStyle="#ffffff66",t.fillRect(0,0,i,s),t.fillStyle="#fff",t.fillRect(0,0,7,s),t.fillRect(i-7,0,7,s),t.lineWidth=11,t.strokeStyle="#fff",t.lineJoin="miter",t.beginPath(),t.moveTo(13,16),t.lineTo(i/2,42),t.lineTo(i-13,16),t.stroke()}),e.road.wrapT=gr}function RA(n){let e=new yn,t=new un(new Float32Array(Kc*6),3),i=new un(new Float32Array(Kc*4),2),s=[];for(let o=0;o<Kc-1;o++)s.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);e.setAttribute("position",t),e.setAttribute("uv",i),e.setIndex(s);let r=new je(e,new At({map:n.road,transparent:!0,depthWrite:!1,side:cn,color:Ht.dodge}));return r.frustumCulled=!1,r.renderOrder=2,r}function Uv(n){let e=new ut,t=RA(n),i=new Zt(new Xt({map:n.ring,transparent:!0,depthWrite:!1,color:Ht.dodge,blending:mt}));i.renderOrder=4,e.add(t,i);let s=0,r=0;function o(a,c,f){let h=t.geometry.attributes.position,u=t.geometry.attributes.uv,d=Jc(Kc,c.length),m=0;for(let l=0;l<d;l++){let x=c[AA(0,l-1)],p=c[Jc(d-1,l+1)],g=c[l],v=p.x-x.x,S=p.z-x.z,_=Nv(v,S)||1;l&&(m+=Nv(g.x-c[l-1].x,g.z-c[l-1].z));let A=Ke(a.room,g.x,g.z,0,g.y+.1)+.075,M=S/_*f/2,y=-v/_*f/2;h.setXYZ(l*2,g.x-M,A,g.z-y),h.setXYZ(l*2+1,g.x+M,A,g.z+y),u.setXY(l*2,0,m/.62),u.setXY(l*2+1,1,m/.62)}h.needsUpdate=u.needsUpdate=!0}return e.sync=(a,c,f)=>{let h=ma(a,c);if(e.visible=!!h?.path,!e.visible)return;let u=h.hit?.36:.11;(s!==h.version||r!==u)&&(s=h.version,r=u,o(a,h.path,u));let d=Jc(Kc,h.path.length),m=0,l=d-1;for(;m<d-2&&h.path[m+1].t<=h.past;)m++;if(h.hit)for(;l>m+1&&h.path[l-1].t>h.past+h.t+.12;)l--;t.geometry.setDrawRange(m*6,(l-m)*6);let x=1-Jc(1,h.t/1.1),p=Mr(c)===Ht.back?Ht.back:Ht.dodge;t.material.color.setHex(h.hit?p:Ht.safe),i.material.color.setHex(p),t.material.opacity=h.hit?.62+.3*x+.08*EA(f*22):.5,i.visible=h.hit&&!c.lob,i.visible&&(i.position.set(c.x,c.y,c.z),i.scale.setScalar(.62+1.15*Jc(1,h.t)),i.material.opacity=.5+.5*x,i.material.rotation=f*3)},e}var{sin:Bi,cos:d0,PI:$c,min:pd,max:dd,hypot:CA}=Math,Ss=(n,e,t)=>{let i=pd(1,dd(0,(t-n)/(e-n)));return i*i*(3-2*i)},Ov=[.4,.68,1];function Fv(n,e){e.smoke=n(48,48,t=>{for(let i=0;i<26;i++){let s=i*2.4,r=1.1*Math.sqrt(i)*2.6,o=9.5-i*.17;t.fillStyle=i%3?"#ffffff3a":"#d9d5ea40",t.beginPath(),t.arc(24+d0(s)*r,24+Bi(s)*r,o,0,2*$c),t.fill()}}),e.smoke.magFilter=Bt,e.halo=n(128,128,t=>{let i=t.createRadialGradient(64,64,2,64,64,63);i.addColorStop(0,"#fff"),i.addColorStop(.25,"#ffffffb0"),i.addColorStop(1,"#ffffff00"),t.fillStyle=i,t.fillRect(0,0,128,128)}),e.beams=n(256,256,t=>{t.translate(128,128);let i=t.createRadialGradient(0,0,8,0,0,127);i.addColorStop(0,"#ffffffd0"),i.addColorStop(1,"#ffffff00"),t.fillStyle=i;for(let s=0;s<14;s++){let r=s*$c/7,o=.07+.05*(s%3);t.beginPath(),t.moveTo(0,0),t.lineTo(d0(r-o)*128,Bi(r-o)*128),t.lineTo(d0(r+o)*128,Bi(r+o)*128),t.fill()}}),e.blank=n(4,4,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s)})}function IA(n,e,t=8.5){let i=0;Pt.booms.forEach((r,o)=>{if(n<r)return;let a=pd(1,(n-r)/.34),c=o?Ov[o-1]:0;i=c+(Ov[o]-c)*(1+1.7*(a-1)**3+.7*(a-1)**2)});let s=Ss(Pt.shrink,Pt.reveal,n);return i*t+(e-i*t)*s}function Bv(n){let e=new ut,t=(h,u,d,m)=>{let l=new Zt(new Xt({map:h,transparent:!0,depthWrite:!1,depthTest:!1,color:d,opacity:0,...m?{blending:mt}:{alphaTest:.012}}));return l.renderOrder=u,e.add(l),l},i=new je(new wt(1,1),new At({map:n.blank,color:197132,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));i.renderOrder=5,e.add(i);let s=t(n.beams,6,16758344,!0),r=t(n.halo,6,16762726,!0),o=t(n.sasson0,8,459791),a=Array.from({length:34},(h,u)=>{let d=u%2;return{s:t(n.smoke,d?9:7,16777215),front:d,side:Bi(u*12.9)*.5+(u%7-3)*.74,y:.2+(u*.618%1)**1.5*4.4,size:1.9+u*.37%1*2.1,at:u*.271%1*1.15,spin:(u%5-2)*.12,tilt:u*1.7}}),c=Array.from({length:12},(h,u)=>{let d=new je(new wt(1,1),new At({map:n.smoke,transparent:!0,depthWrite:!1,depthTest:!1,opacity:0}));return d.rotation.x=-$c/2,d.renderOrder=9,e.add(d),{m:d,side:(u%6-2.5)*1.45,near:u<6?1.1:2.3+.5*Bi(u*3),size:3.4+u%3}}),f=Array.from({length:32},(h,u)=>({s:t(n.blank,10,u%4?16763730:5894911,!0),k:u*.618%1,side:(u*.383%1-.5)*7,v:.16+u*.27%1*.2}));return e.sync=(h,u,d,m)=>{let l=h.t,x=CA(h.x-u.x,h.z-u.z)||1,p=(h.x-u.x)/x,g=(h.z-u.z)/x,v=pd(x,5.4),S=x-v,_=pd(h.y,u.y),A=1.2,M=(w,E,L,k,U=1)=>w.position.set(h.x-g*E-p*(k+S*U),h.y+(_-h.y)*U+L,h.z+p*E-g*(k+S*U)),y=Ss(.9,2,l),b=Ss(Pt.shrink,Pt.hello,l),N=Ss(1.7,3.4,l)*(1-b);i.position.copy(d.position),i.quaternion.copy(d.quaternion),i.translateZ(-.1),i.scale.set(.9,.5,1),i.material.opacity=.7*Ss(.15,1.2,l)*(1-Ss(Pt.reveal,Pt.fight-.3,l));let P=1-Ss(Pt.shrink,Pt.reveal,l),I=.865+u.y-_+v*Math.tan(d.fov*$c/360)*.93,C=IA(l,m,I/.7);M(s,0,2.7*A,-.7),s.scale.setScalar((12+Bi(l*1.3))*A),s.material.rotation=l*.11,s.material.opacity=.62*N,M(r,0,2.6*A,-.6),r.scale.setScalar((8.8+.35*Bi(l*2.1))*A),r.material.opacity=.92*N,o.visible=l>=Pt.booms[0]&&l<Pt.reveal,M(o,0,C*.469,0,P),o.scale.setScalar(dd(.01,C)),o.material.opacity=.97;for(let w of a){let E=Ss(Pt.smoke+w.at,Pt.smoke+w.at+1.1,l),L=b*b,k=w.size*(.45+.55*E+.7*L)*A;M(w.s,w.side*(.6+.4*E+1.5*L)*A,dd(k*.36,w.y*(.35+.65*E)*A)+.9*L+.1*Bi(l*1.1+w.tilt),w.front?.7+.5*Bi(w.tilt):-.35),w.s.scale.setScalar(k),w.s.material.rotation=w.tilt+l*w.spin,w.s.material.opacity=y*E*(1-b)*(w.front?w.y>1.9?.34:.72:.85);let U=N*dd(0,1-Math.abs(w.side)/3.2);w.s.material.color.setRGB(.42+.5*U,.4+.27*U,.56-.12*U)}for(let[w,E]of c.entries()){let L=Ss(Pt.smoke+.3,Pt.smoke+2,l)*(1-b);M(E.m,(E.side+.3*Bi(l*.5+w))*A,.05+w*.006,E.near*(.5+.5*L)),E.m.rotation.z=w*1.9+l*.07,E.m.scale.setScalar(E.size*A*(.6+.4*L)),E.m.material.opacity=.62*L,E.m.material.color.setRGB(.42+.4*N,.4+.2*N,.56-.1*N)}for(let w of f){let E=(w.k+l*w.v)%1;M(w.s,(w.side*(1-.35*E)+.35*Bi(l*2+w.k*20))*A,E*5.4,.3*Bi(w.k*40)),w.s.scale.setScalar(.035+.05*(w.k*7%1)),w.s.material.opacity=Ss(1.4,2.4,l)*(1-Ss(Pt.reveal,Pt.fight,l))*Bi(E*$c)}},e}function Gv(n,e){let t=n.look==="gold",i=t?8:0;return n.mode==="out"?e-n.outAt<.42?14:15:n.mode==="strip"?t?7:6:n.mode==="entrance"?0:n.leap?i+1:n.wind>0?n.move==="stomp"?11:t?8:3:n.anim>.12?n.move==="stomp"?12:t?9:4:n.flinch>0?i+5:n.speed>.4?i+1+Math.floor(n.stride*1.6)%2:i}var jc=new H;function ns(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;jc.copy(e),jc[i]=0,jc.normalize();let f=.5*o/(o+a),h=1-jc.angleTo(n)/c;return Math.sign(jc[t])===1?h*f:a/(o+a)+f+f*(1-h)}var md=class n extends Ct{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new H,f=new H,h=new H(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,l=u.length/6,x=new H,p=.5/o;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(c.fromArray(u,g),f.copy(c),f.x-=Math.sign(f.x)*p,f.y-=Math.sign(f.y)*p,f.z-=Math.sign(f.z)*p,f.normalize(),u[g+0]=h.x*Math.sign(c.x)+f.x*r,u[g+1]=h.y*Math.sign(c.y)+f.y*r,u[g+2]=h.z*Math.sign(c.z)+f.z*r,d[g+0]=f.x,d[g+1]=f.y,d[g+2]=f.z,Math.floor(g/l)){case 0:x.set(1,0,0),m[v+0]=ns(x,f,"z","y",r,i),m[v+1]=1-ns(x,f,"y","z",r,t);break;case 1:x.set(-1,0,0),m[v+0]=1-ns(x,f,"z","y",r,i),m[v+1]=1-ns(x,f,"y","z",r,t);break;case 2:x.set(0,1,0),m[v+0]=1-ns(x,f,"x","z",r,e),m[v+1]=ns(x,f,"z","x",r,i);break;case 3:x.set(0,-1,0),m[v+0]=1-ns(x,f,"x","z",r,e),m[v+1]=1-ns(x,f,"z","x",r,i);break;case 4:x.set(0,0,1),m[v+0]=1-ns(x,f,"x","y",r,e),m[v+1]=1-ns(x,f,"y","x",r,t);break;case 5:x.set(0,0,-1),m[v+0]=ns(x,f,"x","y",r,e),m[v+1]=1-ns(x,f,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{PI:_i,sin:Gn,cos:xd,min:Gi,max:wr,exp:Hv,pow:PA}=Math,en=1119012,Di=4542051,Tr=12176081,Ms=593176,Yv=16738828,yd=16758315,Vv=34177,x0=6422517,Ar,ef,g0,hl,tf,Wv,$o=0,gd=0,Xv=0,p0=0,m0=0,fl=0,Qc=0;function ws(n){let e=new ut;return n.add(e),e.userData.pieces=[[],[]],e}function ul(n,e,t,i,s,r,o=0,a=0,c=0,f=0){let h=e.index?e.toNonIndexed():e;h.rotateX(o),h.rotateY(a),h.rotateZ(c),h.translate(i,s,r);let u=new $e(t),d=new Float32Array(h.attributes.position.count*3);for(let m=0;m<d.length;m+=3)u.toArray(d,m);h.setAttribute("color",new un(d,3)),n.userData.pieces[f].push(h)}function gt(n,e,t,i,s,r,o,a,c=0,f=0,h=0){ul(n,c?new md(r,o,a,1,c):new Ct(r,o,a),e,t,i,s,0,0,f,h)}function Nt(n,e,t,i,s,r,o,a=0,c=12){ul(n,new Gt(r,r,o,c),e,t,i,s,_i/2,0,0,a)}function y0(n){for(let[e,t]of n.userData.pieces.entries()){if(!t.length)continue;let i=e?new At({vertexColors:!0}):new Tc({vertexColors:!0,specular:3421762,shininess:34,flatShading:!0});n.add(new je(al(t),i));for(let s of t)s.dispose()}delete n.userData.pieces}function vd(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new yr(t);return i.colorSpace=qn,i.magFilter=Bt,i}function qv(n){let e=ws(Ar),t=ws(e),i=ws(e),s=ws(e),r=ws(e),o=n?Vv:Yv,a=n?16766309:x0,c=(...x)=>gt(e,...x);c(en,0,-.042,0,.138,.178,.219,.021),c(Di,0,.003,0,.141,.124,.181,.019),c(o,0,.008,.014,.148,.122,.15,.018),c(Ms,0,.013,.076,.14,.112,.052,.013),c(Tr,0,.014,.094,.129,.097,.024,.012),c(en,0,.015,.1,.121,.091,.02,.011),c(Ms,0,.019,.11,.108,.057,.009,.004),c(o,0,-.025,.101,.095,.01,.018,.003);for(let x of[-1,1]){let p=x*.073;c(en,p,0,-.035,.018,.085,.206,.005),c(o,p,.009,-.034,.023,.072,.186,.006),c(Di,p,.046,-.044,.017,.012,.155,.004),c(Ms,p*1.16,.014,-.038,.005,.027,.113);for(let g=0;g<5;g++)c(a,p*1.198,.014,-.08+g*.021,.003,.014,.012,0,0,1);for(let g of[-.021,.053])Nt(e,Di,x*.053,g,.111,.005,.005,0,6),Nt(e,Ms,x*.053,g,.114,.002,.002,0,6);c(en,x*.047,.074,-.036,.015,.034,.037,.004),c(a,x*.047,.08,-.016,.007,.008,.003,0,0,1)}for(let x of[-1,1]){c(Ms,x*.063,.061,-.093,.024,.015,.077,.004);for(let p=0;p<5;p++)c(yd,x*.063,.069,-.122+p*.015,.023,.003,.008,0,0,1);Nt(e,Tr,x*.069,.053,.069,.012,.032,0,8),Nt(e,Ms,x*.069,.053,.087,.007,.006,0,6),c(Di,x*.047,.071,.026,.009,.007,.089),c(en,x*.047,.071,.042,.014,.011,.016,.002)}c(Di,0,.053,-.152,.075,.016,.14,.003);for(let x=0;x<8;x++)c(en,0,.065,-.212+.015*x,.071,.015,.009);gt(t,Ms,0,.062,.005,.076,.02,.158,.005),gt(t,o,0,.074,.009,.067,.017,.129,.005);for(let x=0;x<6;x++)gt(t,en,0,.083,-.041+.016*x,.046,.004,.009);gt(t,a,0,.074,.075,.047,.007,.003,0,0,1),gt(s,en,-.076,-.065,-.014,.066,.11,.129,.012),gt(s,Di,-.083,-.051,-.014,.068,.079,.112,.008),gt(s,Ms,-.09,-.049,-.014,.064,.058,.094,.006);for(let x=-1;x<=1;x++){let p=-.014+x*.03;gt(s,a,-.122,-.047,p,.01,.041,.02,.004,0,1),gt(s,Tr,-.121,-.021,p,.013,.01,.023,.003)}gt(s,o,-.088,-.093,-.014,.073,.021,.119,.004),Nt(r,en,-.053,-.083,-.187,.043,.135),ul(r,new Gt(.047,.058,.225,9),2630714,-.101,-.152,-.135,-.61,0,-.63),gt(r,Di,-.094,-.115,-.16,.072,.04,.091,.009,-.48),gt(r,o,-.094,-.105,-.16,.071,.012,.074,.004,-.48);for(let x=0;x<4;x++)gt(r,en,-.065,-.05,-.235+x*.025,.049,.068,.023,.01,-.2),gt(r,Di,-.083,-.04,-.235+x*.025,.016,.025,.021,.006,-.3);if(gt(r,3288132,-.074,-.026,-.161,.037,.077,.042,.013,-.37),n){gt(e,Vv,0,-.01,-.202,.194,.143,.22,.024),gt(e,en,0,.046,-.218,.176,.041,.176,.013);for(let x of[-1,1]){gt(e,Tr,.049*x,.058,-.216,.063,.024,.166,.006),gt(e,Ms,.049*x,.071,-.216,.042,.006,.148,.003),gt(i,10897176,.05*x,.067,-.213,.029,.112,.122,.011),gt(i,16758088,.05*x,.069,-.213,.031,.097,.11,.009),gt(i,13070630,.05*x,.113,-.213,.047,.023,.129,.011),gt(i,16762474,.05*x,.116,-.213,.039,.023,.116,.009);for(let p=-2;p<=2;p++)gt(i,11752733,.05*x,.127,-.213+.018*p,.026,.004,.007);for(let p=-1;p<=1;p++){let g=p*.049;Nt(r,en,x*.049,g,-.375,.026,.162);for(let v=0;v<4;v++)Nt(r,16736790,x*.049,g,-.322-.022*v,.027,.01,1);Nt(r,Di,x*.049,g,-.425,.032,.042),Nt(r,yd,x*.049,g,-.438,.033,.011)}gt(e,Tr,x*.095,.006,-.187,.022,.106,.173,.008);for(let p=0;p<5;p++)gt(e,en,x*.105,.01,-.253+p*.029,.009,.077,.018,.004)}}else{Nt(e,Di,0,0,-.165,.069,.099),Nt(e,en,0,0,-.212,.075,.038),Nt(e,o,0,0,-.235,.073,.022),Nt(e,a,0,0,-.248,.067,.006,1);for(let x=0;x<6;x++){let p=Gn(_i*x/3)*.046,g=xd(_i*x/3)*.046;Nt(i,Di,p,g,-.363,.021,.213),Nt(i,en,p,g,-.338,.017,.119),Nt(i,a,p,g,-.35,.018,.063,1);for(let v of[-.27,-.306,-.393,-.458])Nt(i,Tr,p,g,v,.022,.011)}for(let x of[-.28,-.42]){Nt(i,en,0,0,x,.077,.042),Nt(i,o,0,0,x,.078,.024);for(let p=0;p<12;p++){let g=_i*p/6;gt(i,Ms,Gn(g)*.077,xd(g)*.077,x,.017,.006,.026,0,-g)}}Nt(i,en,0,0,-.469,.072,.024),Nt(i,a,0,0,-.477,.073,.006,1)}for(let x of[e,i,s,t,r])y0(x);let f=vd(240,112),h=new je(new wt(.094,.046),new At({map:f}));h.position.set(0,.018,.115),e.add(h);let u=vd(256,256),d=u.image.getContext("2d");d.translate(128,128);let m=d.createRadialGradient(0,0,1,0,0,124);for(let[x,p]of[[0,"#fff"],[.22,"#fffae9"],[.42,n?"#ffdc42":"#aaffff"],[.72,n?"#f94f19":"#17beff"],[1,"#20103e00"]])m.addColorStop(x,p);d.beginPath();for(let x=0;x<32;x++){let p=x*_i/16,g=x%2?29+x*57%17:83+x*39%42;d.lineTo(g*xd(p),g*Gn(p))}d.closePath(),d.fillStyle=m,d.fill(),d.globalAlpha=.4,d.fillRect(-128,-128,256,256);let l=new Zt(new Xt({map:u,depthTest:!1,depthWrite:!1,blending:mt}));return l.position.set(0,0,-.51),e.add(l),{root:e,wheel:i,feed:s,slide:t,arm:r,lcd:f,flash:l}}function LA(){let n=ws(Ar),e=ws(n),t=ws(n),i=ws(n),s=ws(n),r=4016774,o=15018821,a=16775394,c=16734838,f=(...p)=>gt(n,...p);Nt(n,r,0,.012,-.21,.079,.43,0,18),Nt(n,en,0,.012,-.05,.086,.12,0,18),Nt(n,Di,0,.012,-.28,.085,.03,0,18),Nt(n,Di,0,.012,-.355,.085,.022,0,18),ul(n,new Gt(.108,.08,.075,18),en,0,.012,-.45,-_i/2),ul(n,new Gt(.111,.102,.02,18),o,0,.012,-.488,-_i/2),Nt(n,395023,0,.012,-.497,.09,.006,1,18);for(let p=0;p<8;p++){let g=p*_i/4;Nt(n,yd,.086*Gn(g),.012+.086*xd(g),-.28,.006,.036,0,6)}for(let p of[-1,1]){f(en,p*.079,.012,-.17,.016,.05,.19,.004);for(let g=0;g<6;g++)f(c,p*.089,.012,-.245+g*.03,.004,.022,.015,0,0,1)}f(en,0,-.05,.01,.125,.12,.2,.018),f(r,0,-.036,.02,.134,.08,.16,.014),f(Ms,0,.018,.104,.122,.076,.014,.006),f(Di,0,.062,.08,.1,.014,.05,.004),gt(e,en,0,.097,-.12,.15,.014,.21,.004);for(let p=0;p<7;p++)gt(e,p%3===2?14275520:a,.002*(p%2?1:-1),.108+.0085*p,-.12+.003*(p%3-1),.13,.0068,.182);gt(e,o,0,.137,-.205,.07,.05,.02,.004);for(let p of[-1,1])gt(e,Tr,p*.021,.172,-.203,.006,.036,.006);gt(e,Tr,0,.189,-.203,.046,.006,.006);for(let p=0;p<4;p++)gt(e,5464191,-.012,.166,-.075-.028*p,.08,.001,.008);gt(i,en,-.1,-.03,-.03,.05,.09,.12,.01);for(let p=0;p<3;p++)gt(i,[2152447,16727972,16767034][p],-.127,-.03,-.065+p*.034,.006,.05,.022,0,0,1);Nt(s,en,-.02,-.093,-.27,.038,.12),ul(s,new Gt(.047,.058,.225,9),2630714,-.085,-.165,-.21,-.61,0,-.5);for(let p=0;p<4;p++)gt(s,en,-.04,-.07,-.318+p*.026,.075,.04,.023,.01,-.2);gt(s,r,-.075,-.115,-.235,.071,.014,.074,.004,-.4);for(let p of[n,t,i,e,s])y0(p);let h=vd(240,112),u=new je(new wt(.098,.048),new At({map:h}));u.position.set(0,.018,.1125),n.add(u);let d=vd(128,128),m=d.image.getContext("2d"),l=m.createRadialGradient(64,64,2,64,64,62);l.addColorStop(0,"#fff"),l.addColorStop(.3,"#fff2b8"),l.addColorStop(.6,"#ff6a2e"),l.addColorStop(1,"#ff2a4400"),m.fillStyle=l,m.fillRect(0,0,128,128);let x=new Zt(new Xt({map:d,depthTest:!1,depthWrite:!1,blending:mt}));return x.position.set(0,.012,-.56),n.add(x),{root:n,wheel:t,feed:i,slide:e,arm:s,lcd:h,flash:x}}function zA(n,e,t){let i=e.reload?"LOAD":String(e.ammo).padStart(2,"0"),s=e.streak%e.tune.bolt===e.tune.bolt-1,r=i+":"+e.charge+":"+s;if(r===n.last)return;n.last=r;let o=n.lcd.image.getContext("2d"),a=s?"#f690ff":e.charge===10?"#ff48c8":["#5ffff0","#ffbd3e","#ff8296"][t];o.fillStyle="#020717",o.fillRect(0,0,240,112),o.fillStyle=a,o.font="74px Impactful",o.fillText(i,9,78,102),o.font="bold 29px Display",o.fillText(s?"POWER":["CC-9000","PANINI","PDF-614"][t],126,39,102),o.fillStyle="#fff2da",o.fillText(s?"SHOT":e.charge===10?"ALL!":"REPLY",126,73,102);for(let c=0;c<10;c++)o.fillStyle=c<e.charge?a:"#263441",o.fillRect(7+23*c,91,19,13);n.lcd.needsUpdate=!0}function DA(){Ar=new xr,ef=new Bn(56,1,.012,4),g0=[qv(!1),qv(!0),LA()],Ar.add(new Vo(16448255,9606600,1.35));for(let[n,e,t,i,s]of[[16772569,2.33,-1,3,1],[6736639,3,2,1,-3],[16749410,1.25,-2,-1,-2]]){let r=new to(n,e);r.position.set(t,i,s),Ar.add(r)}hl=new _r(x0,0,1.5),Ar.add(hl),tf=Array.from({length:9},()=>{let n=ws(Ar);return Nt(n,yd,0,0,0,.006,.026,0,7),Nt(n,en,0,0,.005,.0063,.006),Nt(n,Tr,0,0,-.012,.0067,.004),y0(n),n.visible=!1,n})}function Zv(n,e,t){if(e.result)return;Ar||DA();let i=e.time,s=Gi(.08,wr(0,i-Xv)),r=e.p;if(Wv!==e){Wv=e,$o=0,gd=0,p0=r.a,m0=r.pitch,fl=Qc=0;for(let L of tf)L.visible=!1}Xv=i,ef.aspect!==t&&(ef.aspect=t,ef.updateProjectionMatrix());let o=e.gun,a=i-e.shotAt,c=i-e.swapAt;(c>.075||e.recoil)&&($o=o),g0.forEach((L,k)=>L.root.visible=k===$o);let f=g0[$o],h=Gi(1,t*1.1),u=e.reload/e.tune.reload,d=Gn(_i*u),m=c<.18?Gn(c/.18*_i):0,l=e.bolt>.11,x=Gn(_i*e.rush/.235),p=Gn(Gi(_i,a*(o?20:38)))*Hv(-a*(o?8:13))*(l?1.28:1)*(o===2?1.45:1),g=Gn(e.stinger/.49*_i)*Gn(e.enemyBearing-r.a),v=o===1&&a<.43?wr(0,Gn((a-.115)*10)):0,S=Gn(a*32)*Hv(-a*8),_=r.grounded?e.walk:0,A=e.bob,M=wr(-1,Gi(1,r.vy*.12)),y=Gn(e.land*_i/.205),b=Gn(r.a-p0);fl+=(wr(-.064,Gi(.064,b*.48))-fl)*Gi(1,s*17),Qc+=(wr(-.035,Gi(.035,(r.pitch-m0)*.44))-Qc)*Gi(1,s*17),m0=r.pitch,p0=r.a;let N=(e.impact/.45)**2,P=-M*.136-N*e.thump*.38-d*.81+.048*Gn(A)*_+fl*1.8+S*.098-g*.34-.11*v-.24*x;f.root.scale.setScalar(.94*h),f.root.rotation.set(.082+p*(o?.27:.13)-d*.06+Qc,.171+d*.36+fl,P,"YXZ"),f.root.position.set((.158+.009*Gn(A)*_+fl*.52-d*.014+.03*g+.035*x)*h*Gi(1,t*1.12),-.185*h-.029*M-.048*y-.086*N-(1-h)*.155-.097*m-.018*d+.008*Gn(2*A)*_+.003*Gn(2.3*i)-Qc-.049*x+.004*S-.011*v,(-.483+p*(o?.058:.031))*wr(.82,h));let I=e.sasson,C=e.arrival?1-wr(0,Gi(1,(e.arrival.t-4.72)/.42)):I?.mode==="entrance"?Gi(1,I.t/.35)*(1-wr(0,Gi(1,(I.t-Pt.fight+.5)/.42))):0,w=C*C*(3-2*C);if(w>.995)return;f.root.position.y-=w*.42*h,f.root.rotation.x-=w*.75,f.root.rotation.z-=w*.35,f.slide.position.z=p*.06+d*.055,f.feed.position.set(-d*.045,-PA(d,3)*.19,.016*d),f.arm.position.z=v*.092+d*.047,$o?$o===1?f.wheel.position.y=.061*S-d*.055:(f.slide.position.y=-d*.09-(1-e.ammo/e.cap)*.028,f.slide.rotation.z=.05*S):f.wheel.rotation.z=(e.rounds-Math.exp(-a*19))*_i/3,zA(f,e,$o);let E=wr(0,1-a/(o?.127:.086));if(hl.intensity=E*(o?.76:.42),E&&(hl.color.setHex(l?14032639:o?Yv:x0),f.flash.material.color.setHex(l?16740858:16777215),f.flash.getWorldPosition(hl.position),hl.position.y+=.11,f.flash.material.rotation=i*21,f.flash.material.opacity=Gi(1,E*1.7),f.flash.scale.setScalar(h*(l?.57:o?.425:.262)*Math.sqrt(E))),f.flash.visible=E>0,gd!==e.rounds){gd=e.rounds;for(let L=0;L<(o===2?0:o?3:1);L++){let k=tf[(gd*2+L)%tf.length];k.visible=!0,k.at=i,k.v=.67+Math.random()*.4,k.side=L===1?1:-1,k.speed=.54+Math.random()*.57}}for(let L of tf)if(L.visible){let k=i-L.at;if(k>.49){L.visible=!1;continue}L.position.set((.105+L.side*L.speed*k)*h,(-.127+L.v*k-3.3*k*k)*h,(-.52+k*.38)*h),L.rotation.set(k*22,k*17+L.speed,k*13)}n.autoClear=!1,n.clearDepth(),n.render(Ar,ef),n.autoClear=!0}var{sin:pl,cos:v0,PI:dl,min:_d}=Math;function _0(n,e){let t="#102b50",i="#d79028",s=e?"#007452":"#c41c28",r=n.createLinearGradient(0,0,230,480);r.addColorStop(0,"#fff9df"),r.addColorStop(.48,"#fffedc"),r.addColorStop(1,"#ffda8b"),n.fillStyle=t,n.fillRect(0,0,640,480),n.fillStyle=r,n.fillRect(8,8,624,464);for(let[o,a,c]of[[17,i,6],[26,t,3]])n.strokeStyle=a,n.lineWidth=c,n.strokeRect(o,o,640-2*o,480-2*o);n.fillStyle=t,n.fillRect(35,36,570,119),n.fillStyle="#fff8d9",n.textAlign="center",n.direction="rtl",n.font="bold 92px Hebrew, sans-serif",n.fillText("\u05EA\u05E2\u05D5\u05D3\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA",320,127,545),n.fillStyle=t,n.font="bold 46px Hebrew, sans-serif",n.fillText("\u05D1\u05E9\u05E8\u05D9",497,222),n.fillStyle=i;for(let o of[244,267,290])n.fillRect(400,o,183,7);n.save(),n.translate(201,269),n.rotate(-.24),n.fillStyle=t,n.beginPath(),n.ellipse(0,0,133,86,0,0,2*dl),n.fill(),n.fillStyle="#fff6d5",n.beginPath(),n.ellipse(0,-5,123,74,0,0,2*dl),n.fill(),n.fillStyle="#b72126",n.beginPath(),n.ellipse(-2,-6,110,60,0,0,2*dl),n.fill(),n.lineCap="round",n.lineWidth=11,n.strokeStyle="#ffb77b";for(let o of[-88,-49,-10])n.beginPath(),n.moveTo(o,-26),n.quadraticCurveTo(o+18,-21,o+30,28),n.stroke();n.lineWidth=13,n.strokeStyle="#fffde3",n.beginPath(),n.ellipse(61,-11,22,28,0,0,2*dl),n.stroke(),n.restore(),n.strokeStyle="#174a91",n.lineWidth=7,n.beginPath(),n.moveTo(112,418),n.bezierCurveTo(306,335,97,389,165,418),n.bezierCurveTo(211,437,232,349,214,404),n.lineTo(253,387),n.lineTo(235,413),n.lineTo(332,398),n.stroke(),n.save(),n.translate(477,368),n.rotate(-.16),n.fillStyle="#fff4cd",n.fillRect(-115,-51,230,102),n.lineWidth=10,n.strokeStyle=s,n.strokeRect(-115,-51,230,102),n.font="bold 77px Hebrew, sans-serif",n.fillStyle=s,n.fillText(e?"\u05DE\u05D0\u05D5\u05E9\u05E8":"\u05DB\u05E9\u05E8",0,24,208),n.restore()}function Jv(n,e,t,i){let s=e.move==="papers"&&e.wind>0;if(!s&&!n.copies)return;n.copies||(n.copies=[-1,1,0].map(()=>{let o=new Zt(new Xt({map:i.certificate,depthWrite:!1,transparent:!0}));return n.add(o),o.renderOrder=3,o}));let r=_d(1,t*1.55);n.copies.forEach((o,a)=>{if(o.visible=!!s,!s)return;let c=[-1,1,0][a],f=.47+r*(.19+.27*c),h=.32+.045*a,u=.13+.51*r;o.position.set(f*v0(e.aim)+h*pl(e.aim),.85+r*(.39+.065*a),f*pl(e.aim)-h*v0(e.aim)),o.material.rotation=c*r*.56+.115*pl(t*13),o.scale.set(u,u*.75,1)})}function Kv(n,e){let t=new ut,i=new je(new wt(.92,.69,10,6),new At({map:n.certificate,side:cn})),s=new Zt(new Xt({map:n.fire,color:4059135,transparent:!0,depthWrite:!1,blending:mt})),r=new je(new wt(1.32,.83),new At({map:e,transparent:!0,depthWrite:!1}));r.rotation.x=-dl/2,t.add(i,s,r);let o=i.geometry.attributes.position;return t.sync=(a,c)=>{t.position.set(a.x,a.y,a.z);let f=_d(1,a.age/a.travel),h=(a.copy<0?-1:1)*2*dl;i.quaternion.copy(c.quaternion),i.rotateZ((a.back?-1:1)*h*_d(1,f*1.9)+.12*pl(a.age*11));let u=_d(1,.78*c.position.distanceTo(t.position));i.scale.setScalar(u),i.rotateX(.26*pl(a.age*12)),i.rotateY(.34*v0(8*a.age+a.copy)),i.material.map=a.back?n.approved:n.certificate;for(let d=0;d<o.count;d++){let m=o.getX(d),l=o.getY(d);o.setZ(d,.06*pl(l*8-m*5+a.age*19)+m*m*.25)}o.needsUpdate=!0,r.position.y=.02-a.y,s.scale.setScalar((a.back?1.97:1.46)*u),s.material.opacity=.26,s.material.color.setHex(a.back?2752417:3801087)},t}var{sin:b0,cos:$v,PI:nf}=Math;function Er(n,e,t,i={}){let s=new je(e,new At({color:t,...i}));return n.add(s),s}function NA(n,e){let t=new yn,i=new un(new Float32Array(66),3),s=[];for(let o=0;o<20;o+=2)s.push(o,o+1,o+2,o+2,o+1,o+3);t.setAttribute("position",i),t.setIndex(s);let r=Er(n,t,6815743,{side:cn,transparent:!0,opacity:.68,blending:mt,depthWrite:!1});return r.frustumCulled=!1,r.redraw=o=>{t.setDrawRange(0,o.trail.length*6),r.material.color.setHex(o.reflected?16759047:e?4845055:1861870);for(let a=0;a<=o.trail.length;a++){let c=a?o.trail[a-1]:o,f=o.trail[a]||c,h=c===f?o.yaw:Math.atan2(c.x-f.x,f.z-c.z),u=1-a/11,d=(e?.048:.31)*u,m=e*.386*u;i.setXYZ(a*2,c.x+$v(h)*(m-d),c.y-.035-d*.45,c.z+b0(h)*(m-d)),i.setXYZ(a*2+1,c.x+$v(h)*(m+d),c.y-.035+d*.45,c.z+b0(h)*(m+d))}i.needsUpdate=!0},r}function kA(n,e){let t=new ut,i=new ut;t.add(i);let s=Er(i,new Gt(.469,.458,.09,48),1057619),r=Er(i,new Gt(.479,.479,.032,48),16747308),o=[];for(let h of[-1,1]){let u=Er(i,new qs(.459,56),16777215,{map:n.planet,side:cn});u.position.y=.049*h,u.rotation.x=-nf/2;let d=Er(i,new es(.463,.015,6,56),14483454);d.rotation.x=nf/2,d.position.y=.042*h,o.push(d)}let a=Er(i,new es(.47,.016,5,14,.8),16777215);a.rotation.x=nf/2,a.position.y=.056;let c=Er(t,new wt(1.9,1.14),16777215,{map:e,transparent:!0,depthWrite:!1});c.rotation.x=-nf/2;let f=[-1,0,1].map(h=>NA(t,h));return t.sync=h=>{i.position.set(h.x,h.y,h.z),i.rotation.set(h.bank,-h.yaw+nf,.25*h.side*b0(h.age*7),"YXZ");for(let u of i.children)(u.material.map||u===a)&&(u.rotation.z=h.side*h.age*(h.reflected?24:14));s.material.color.setHex(h.reflected?10238217:1057619),r.material.color.setHex(h.reflected?16777215:16749353);for(let u of o)u.material.color.setHex(h.reflected?16768050:10944511);c.position.set(h.x,.021,h.z);for(let u of f)u.redraw(h)},t}function UA(n){let e=new ut,t=Er(e,new Ct(.041,.041,.61),16776110);t.position.z=-.29;let i=Er(e,new Ct(.074,.074,.76),16736288,{transparent:!0,opacity:.51,depthWrite:!1,blending:mt});i.position.z=-.37;let s=new Zt(new Xt({map:n.fire,transparent:!0,depthWrite:!1,blending:mt}));return s.scale.setScalar(.36),e.add(s),e.sync=r=>{e.position.set(r.x,r.y,r.z),e.rotation.y=Math.atan2(r.vx,r.vz)},e}function jv(n,e,t){return n.disc?kA(e,t):UA(e)}var{sin:bi,cos:bd,PI:Rr,min:sf,max:ml}=Math,Sd=["michael","sean","yehuda","tal","yaron","yariv","amir"];function Qv(n,{scene:e,mat:t,maps:i,surface:s,canvas:r,machines:o,shadows:a}){let c=i["case"+n.level],f=t({map:a,transparent:!0,depthWrite:!1,opacity:.9}),h=t({map:a,transparent:!0,depthWrite:!1,opacity:.45}),u=_=>(s.push(_),_),d=u(new wt(1,1).rotateX(-Rr/2)),m=u(new Ct(1,.028,1)),l=[16744514,5439481].map(_=>t({color:_}));function x(_,A,M,y,b,N){let P=new je(A,M);return _.add(P),P.position.set(y,b,N),P}let p=u(new Ct),g=[];for(let _ of[.55,.41,1,.32,.94,.77])for(let A of[1,1,.67,.67])g.push(_*A,_*A,_*A);p.setAttribute("color",new Rt(g,3));let v=r(256,256,_=>{_.strokeStyle="#130a1c",_.lineWidth=7;for(let A=0;A<8;A++){_.beginPath(),_.moveTo(136,124);for(let M=1;M<=6;M++){let y=A*.785+bi(A+M*3.8)*.16;_.lineTo(136+34*M*bd(y),124+34*M*bi(y))}_.stroke()}});for(let _ of n.room.blocks){let A=new ut,M=_.r*2;e.add(A),A.position.set(_.x,0,_.z);let y=t({map:n.data.id==="tal"&&_.loot?i.cooler:c,vertexColors:!0});x(A,p,y,0,_.height*.5,0).scale.set(M,_.height,M);let b=x(A,p,t({map:v,transparent:!0,depthWrite:!1}),0,_.height*.5,0);b.scale.set(M+.005,_.height+.006,M+.005),x(A,m,l[_.loot],0,.054,0).scale.set(M+.03,1,M+.03),x(A,d,f,0,.009,0).scale.setScalar(M*2.18),x(A,d,h,0,.012,0).scale.setScalar(M*2.54);let N=x(A,d,t({map:i.fire,color:l[_.loot].color,transparent:!0,depthWrite:!1,blending:mt,opacity:.45}),0,.019,0);N.scale.set(M*1.75,1,M*2.2),o.push(P=>{A.visible=_.hp>0,A.visible&&(y.color.setRGB(1+_.flash*24,1+_.flash*17,1+_.flash*13),N.material.opacity=.28+.1*bi(P*4+_.x)+_.flash,A.rotation.z=_.flash*.14*bi(P*85),b.visible=_.hp===1)})}if([0,4,6,7,9].includes(n.level)){let _=r(8,64,M=>{let y=M.createLinearGradient(0,0,0,64);y.addColorStop(0,"#ffffff"),y.addColorStop(.32,"#ffffff66"),y.addColorStop(1,"#ffffff00"),M.fillStyle=y,M.fillRect(0,0,8,64)}),A=u(new Gt(.085,1.44,5.55,12,1,!0).translate(0,-2.775,0));for(let M of[-1,1]){let y=x(e,A,t({map:_,color:n.data.color,transparent:!0,depthWrite:!1,blending:mt}),M*n.room.w*.49,5.79,-n.room.h*.34);o.push(b=>{y.rotation.z=-M*(.39+bi(b*.97)*.33),y.rotation.x=-.12*bi(b*.84),y.material.opacity=.157+n.host.pulse*.68})}}}function e_(n,e){e.spark=n(256,256,t=>{t.translate(128,128);for(let[i,s]of[[1,"#f56012"],[.86,"#ffd020"],[.59,"#fffce9"]]){t.beginPath();for(let r=0;r<24;r++){let o=r*Rr/12,a=(r%2?30:r%4?78:124)*i;t.lineTo(bd(o)*a,bi(o)*a)}t.closePath(),t.fillStyle=s,t.fill()}}),e.ball=n(128,128,t=>{let i=t.createRadialGradient(49,44,3,65,65,53);i.addColorStop(0,"white"),i.addColorStop(.48,"#ffffec"),i.addColorStop(.76,"#ffd445"),i.addColorStop(1,"#de451d"),t.beginPath(),t.arc(64,64,55,0,Rr*2),t.fillStyle=i,t.fill(),t.strokeStyle="#581226",t.lineWidth=4,t.stroke()})}function t_(n,e,t){e.meeting=n(256,256,i=>{i.translate(128,128),i.rotate(-.15),i.fillStyle="#141029",i.fillRect(-105,-95,210,190),i.fillStyle="#fff0ba",i.fillRect(-99,-88,198,176),i.fillStyle="#ee2e41",i.fillRect(-99,-88,198,57),i.textAlign="center",i.fillStyle="#fff",i.font="40px Display",i.fillText("DAILY",0,-46),i.fillStyle="#1a1238",i.font="80px Impactful",i.fillText("5 MIN",0,61,178);for(let s of[-68,68])i.fillRect(s,-108,14,32)}),e.envelope=n(256,256,i=>{let s=(r,o,a,c,f)=>{i.fillStyle=r,i.fillRect(o,a,c,f)};s("#101633",10,51,236,166),s("#74c8e1",20,61,216,146),i.lineJoin="round",i.lineWidth=12,i.strokeStyle="#243868",i.beginPath(),i.moveTo(19,203),i.lineTo(128,113),i.lineTo(237,203),i.stroke(),i.beginPath(),i.moveTo(18,60),i.lineTo(128,151),i.lineTo(238,60),i.closePath(),i.fillStyle="#fff8d9",i.fill(),i.stroke(),i.beginPath(),i.arc(200,62,47,0,2*Rr),i.fillStyle="#ff304d",i.fill(),i.strokeStyle="#fff8d9",i.lineWidth=6,i.stroke(),i.fillStyle="#fff",i.textAlign="center",i.font="47px Impactful",i.fillText("99+",200,80,73)}),e["case"+t]=n(384,384,i=>{let s=(r,o,a,c,f)=>{i.fillStyle=r,i.fillRect(o,a,c,f)};s("#050d1d",0,0,384,384),s("#396584",6,6,372,372),s("#0e2038",14,14,356,356),s("#264463",24,24,336,336);for(let r=25;r<360;r+=8)s("#305072",24,r,336,2);for(let r of[8,334])for(let o of[8,334])s("#0a1025",r,o,42,42),s("#7ea6be",r+4,o+4,34,34),s("#1d2a44",r+13,o+13,16,16);for(let r of[30,342])s("#42eedc",r,70,12,243);for(let r of[30,342])s("#a5ccdc",72,r,240,9);s("#061129",59,58,266,268),s("#15233d",64,64,256,254),i.drawImage(e.envelope.image,84,62,216,216),i.fillStyle="#9ffff2",i.textAlign="center",i.font="53px Impactful",i.fillText("INBOX",192,304)})}function n_({move:n,wind:e,strike:t,recover:i},s){return n!=="cans"?6:e?s<.12?0:s<.72?1+Math.floor(s*13)%2:3:t>.14?4:t||i>.3?5:6}function i_(n,e){let{move:t,wind:i,rush:s,strike:r,recover:o}=n;return i?n.type==="sean"?e<.18?0:e<.37?1:e<.59?2:e<.79?3:4:n.type==="tal"?e<.13?0:e<.67?1+Math.floor(e*11)%2:3:n.type==="yehuda"?e<.15?0:e<.33?1:e<.57?2:e<.8?3:4:n.type==="michael"?e<.18?0:e<.53?1:e<.89?2:3:e<.18?0:e<.4?1:e<.79?2:3:n.type==="michael"&&t==="clinch"?s?s>.26?4:5:n.anim>.445?4:n.anim>.36?5:o>.28?6:o?7:0:n.type==="yaron"&&t==="smash"&&s?s>.28?4:5:n.type==="sean"||n.type==="yehuda"?r?5:o>.29?6:o?7:0:r?r>.115?4:5:o>.38?5:o>.19?6:o?7:0}var OA=["michael","yaron","gal","yariv","sean"];function s_(n,e,t,i){let s=n.speed>.4&&!n.wind&&!n.recover,r=n.type==="michael"||n.type==="yaron",o=n.rush?bi(Rr*n.rush/.49):0,a=r&&!s?i===3&&n.wind?ml(0,e-.86)*1.77:i===4?.24:i===5?.089:0:0,c=Math.abs(bi(n.stride*2*Rr)),f=n.turn||1,h=s?.055*c:.014*(1+bi(t*4.9)),u=s?.05*(c-.55):.013*bi(t*2.7+(n.slot||0)),d=s?-n.dir*(.066*sf(1,n.speed/3)+.02*bi(n.stride*2*Rr)):.013*bi(t*1.6+(n.slot||0)*2);if(n.wind){let l=ml(0,(e-.8)*5);u=-.085*sf(1,e*2.4)*(1-l)+.095*l,d=f*.045*sf(1,e*2)*(1-1.6*l)+.017*bi(t*68)*ml(0,e-.5)}else if(n.strike){let l=sf(1,n.strike/.24);u=.14*l*bd((1-l)*5.5),d-=f*.085*l}let m=t-(n.landAt??-9);if(m<.6&&(u-=.26*Math.exp(-m*8.5)*bd(m*20)),n.flight){let l=n.flight.t;u=.17*ml(0,1-l*3.4)+.1*ml(0,(l-.72)*3.5)}return{up:h+a+o*.13,tilt:d+n.hit*.62*f,scale:u-n.hit*.6}}function r_(n){let e=n.flight.t,t=n.dir<0?1:-1;if(!OA.includes(n.type)||n.reserve)return(n.type==="amir"?.1:.24)*bi(Rr*2*e);let i=sf(1,ml(0,(e-.14)/.7));return t*2*Rr*i*i*(3-2*i)}var{sin:gl,PI:o_}=Math;function Md(n,e,t,i,s){let r=new je(new Ct(e,t,i),new At({color:s,transparent:!0,depthWrite:!1,blending:mt}));return n.add(r),r}function a_(n,e,t){let i=e.id==="scan"||e.id==="cross",s=e.id==="carpet"||e.id==="upgrade";if(!e.r)s&&(n.base.material.map=t.carpet),n.rails=[-1,1].map(r=>{let o=Md(n,.024,.034,e.d,s?16768083:16733248);return o.position.x=r*(e.w/2-.025),o}),i&&(n.scanner=Md(n,.029,1.25,e.d,16717339),n.scanner.position.y=.628,n.laser=Md(n,.046,.046,e.d,16741213));else if(e.id==="hatch"||e.id==="sync"||e.id==="replyAll"||e.drum){let r=e.drum?"note":e.id==="hatch"?2:e.id==="replyAll"?"envelope":"meeting";n.holo=new Zt(new Xt({map:t[r],transparent:!0,depthWrite:!1})),n.add(n.holo)}}function l_(n,e,t,i,s){let r=n.time;if(e.rails){for(let o of e.rails)o.position.y=s?.03+.48*(1-i):.23+.08*gl(r*16),o.material.opacity=s?i:.88;e.scanner&&(e.scanner.position.x=.47*t.w*gl(i*o_*4),e.laser.position.set(e.scanner.position.x,.62+.57*gl(r*14),0),e.scanner.material.opacity=s?.51*i:.21,e.laser.material.opacity=s?i:.89)}if(e.holo){let o=Math.hypot(n.p.x-t.x,n.p.z-t.z);e.holo.visible=o>1.12,e.holo.scale.setScalar((.81+i*.14)*(t.drum?.62:1)),e.holo.position.y=.4+i**2*.72+.06*gl(r*12),e.holo.material.rotation=.15*gl(r*6),e.holo.material.opacity=s?i:.87}t.r&&(e.clock||(e.clock=new je(new Mc(.941,1,44),new At({color:16772769,transparent:!0,depthWrite:!1,side:cn})),e.clock.rotation.x=-o_/2,e.add(e.clock)),e.clock.position.y=s?.17+.18*(1-i):.051,e.clock.scale.setScalar(t.r*(s?2-i:i)),e.clock.material.opacity=s?i:.88)}function c_(n,e){e.carpet=n(256,2048,(t,i,s)=>{t.fillStyle="#ac0020",t.fillRect(0,0,i,s),t.fillStyle="#ffdf73";for(let r of[2,12,i-6,i-16])t.fillRect(r,0,4,s);t.font="76px Impactful",t.textAlign="center";for(let r=0;r<13;r++)t.fillText("VIP",128,107+r*157),t.fillRect(81,120+r*157,94,3)}),e.note=n(128,128,t=>{t.lineWidth=9,t.font="bold 127px serif",t.textAlign="center",t.strokeStyle="#320418",t.strokeText("\u266B",64,108),t.fillStyle="#fff048",t.fillText("\u266B",64,108)})}function f_(n,e,t,i){let s=n.boss;if(!(!n.result&&s.type==="yehuda"&&s.move!=="papers"&&(s.wind&&t>.77||s.strike))){e.ray&&(e.ray.visible=e.source.visible=!1);return}e.ray||(e.ray=Md(e,.017,.017,1,16724002),e.source=new Zt(new Xt({map:i.fire,blending:mt,transparent:!0,depthWrite:!1})),e.add(e.source));let o=.37*Math.cos(s.aim)+.18*Math.sin(s.aim),a=.37*Math.sin(s.aim)-.18*Math.cos(s.aim),c=s.target.x-s.x-o,f=s.target.z-s.z-a;e.ray.position.set(o+.435*c,.99,a+.435*f),e.ray.scale.z=.87*Math.hypot(c,f),e.ray.rotation.y=Math.atan2(c,f),e.ray.visible=e.source.visible=!0,e.ray.material.opacity=.57+.29*gl(n.time*42),e.source.position.set(o,.99,a),e.source.scale.setScalar(s.strike?.53:.33)}var{hypot:FA,min:BA,max:UP,sin:GA}=Math,h_=16752704,HA=16751150,VA=4653047,WA=16719928;function XA(n){let{p:e,time:t}=n,i=[],s=(r,o,a,c,f,h,u)=>i.push({on:r,x:o,y:a,z:c,color:f,power:h,reach:u,rank:h/(1+.12*FA(o-e.x,c-e.z)**2)});for(let r of n.shots)if(!(r.gone||r.fake)){if(r.ring){s(r,e.x+(r.x-e.x)*.5,r.y+.5,e.z+(r.z-e.z)*.5,16762409,3,7);continue}s(r,r.x,r.y+.15,r.z,Mr(r),3.4+4*BA(1,r.size||.5),4.6)}for(let r of n.fx)r.shock&&s(r,r.x,(r.y||0)+.9,r.z,h_,30*(r.ttl/r.life)**1.5*(r.small?.4:1),9.5);if(n.arrival)for(let r of n.arrival.lights)s(r.on,r.x,r.y,r.z,r.color,r.power,r.reach);for(let r of n.rockets)s(r,r.x,r.y,r.z,h_,5,4.5);for(let r of n.foes)r.burnt>0?s(r,r.x,r.y+1.7,r.z,HA,7+2*GA(t*9),6):r.exposed>0?s(r,r.x,r.y+1.3,r.z,VA,4.5,5):r.wind>0&&s(r,r.x,r.y+1.2,r.z,WA,2+8*(1-r.wind/(r.delay||1)),6);return i.sort((r,o)=>o.rank-r.rank)}function d_(n,e){let t=Array.from({length:e},()=>{let i=new _r(16777215,0,5);return n.add(i),{o:i,on:null}});return i=>{let s=XA(i).slice(0,e),r=[];for(let o of t){let a=s.find(c=>c.on===o.on);a?u_(o,a):(o.on=null,r.push(o))}for(let o of s)if(!t.some(a=>a.on===o.on)){let a=r.pop();a&&(a.on=o.on,u_(a,o))}for(let o of r)o.o.intensity*=.72}}function u_({o:n},e){n.position.set(e.x,e.y,e.z),n.color.setHex(e.color),n.distance=e.reach,n.intensity+=(e.power-n.intensity)*.45}var{min:xl,max:yl,round:p_}=Math,qA="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",S0=(n,e)=>new Pi({uniforms:n,vertexShader:qA,fragmentShader:e,depthTest:!1,depthWrite:!1}),wd=()=>new mi(4,4,{depthBuffer:!1}),ai,m_=!1,M0=0,g_=0;function YA(){let n=o=>({value:o}),e=S0({map:n(null),px:n(new Ye)},`varying vec2 v;uniform sampler2D map;uniform vec2 px;
 vec3 take(vec2 o){vec3 c=texture2D(map,v+o*px).rgb;float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b));
  // Neon glows. White paper mostly does not.
  return c*smoothstep(.72,1.,hi)*(.1+.9*smoothstep(.3,.85,hi-lo));}
 void main(){gl_FragColor=vec4((take(vec2(-1.,-1.))+take(vec2(1.,-1.))+take(vec2(-1.,1.))+take(vec2(1.,1.)))*.25,1.);}`),t=S0({map:n(null),step:n(new Ye)},`varying vec2 v;uniform sampler2D map;uniform vec2 step;
 void main(){vec3 c=texture2D(map,v).rgb*.227;
  c+=(texture2D(map,v+step*1.385).rgb+texture2D(map,v-step*1.385).rgb)*.316;
  c+=(texture2D(map,v+step*3.231).rgb+texture2D(map,v-step*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`),i=S0({map:n(null),near:n(null),far:n(null),glow:n(1),aspect:n(1),wave:n(new Dt),split:n(0),spot:n(new Dt),edge:n(new Dt)},`varying vec2 v;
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
  gl_FragColor=vec4(c,1.);}`),s=new je(new wt(2,2));s.frustumCulled=!1;let r=new xr;r.add(s),ai={bright:e,blur:t,final:i,mesh:s,scene:r,eye:new Wo,a:wd(),b:wd(),c:wd(),d:wd(),w:0,h:0,frame:null,size:new Ye}}function w0(n,e,t){ai.mesh.material=e,n.setRenderTarget(t),n.render(ai.scene,ai.eye)}function ZA(n,e){ai.w=n,ai.h=e,ai.frame?.dispose(),ai.frame=new xc(n,e),ai.frame.minFilter=ai.frame.magFilter=bn;for(let[t,i]of[["a",4],["b",4],["c",12],["d",12]])ai[t].setSize(yl(2,p_(n/i)),yl(2,p_(e/i)))}function JA(){let n=performance.now(),e=n-g_;return g_=n,e<120&&(M0=yl(0,M0+(e>24?1:-1.5))),M0>110&&(m_=!0),!m_}function x_(n,e){if(!JA())return;ai||YA();let{size:t}=ai;n.getDrawingBufferSize(t),(t.x!==ai.w||t.y!==ai.h)&&ZA(t.x,t.y);let{bright:i,blur:s,final:r,a:o,b:a,c,d:f,frame:h}=ai,u=n.autoClear;n.copyFramebufferToTexture(h),n.autoClear=!1,i.uniforms.map.value=h,i.uniforms.px.value.set(1/t.x,1/t.y),w0(n,i,o);let d=(l,x,p,g)=>{s.uniforms.map.value=l.texture,s.uniforms.step.value.set(p/l.width,g/l.height),w0(n,s,x)};d(o,a,1,0),d(a,o,0,1),d(o,c,1,0),d(c,f,1.4,0),d(f,c,0,1.4);let m=r.uniforms;m.map.value=h,m.near.value=o.texture,m.far.value=c.texture,m.aspect.value=t.x/t.y,m.glow.value=e.glow,m.split.value=e.split,m.wave.value.set(...e.wave),m.spot.value.set(...e.spot),m.edge.value.set(...e.edge),w0(n,r,null),n.autoClear=u}var Td=globalThis.matchMedia?.("(prefers-reduced-motion:reduce)").matches;function y_(n,e){let t=n.boss,i=xl(1,n.impact/.45),s=xl(1,n.stinger/.49),r={glow:.6+.4*i,split:0,wave:[.5,.5,9,0],spot:[.5,.5,9,0],edge:[1,.05,.12,0]},o=n.fx.findLast(f=>f.shock&&!f.small);if(o&&!Td){let f=e(o.x,(o.y||0)+.7,o.z),h=1-o.ttl/o.life;f&&(r.wave=[f.x,f.y,.05+h*.75/yl(1,f.far*.16),.032*(1-h)**1.4/yl(1,f.far*.2)],r.glow+=.5*(1-h))}Td||(r.split=.05*s**2+.09*i**2+.035*xl(1,n.rush/.235)),s?r.edge[3]=.38*s**1.5:n.hp>0&&n.hp<=n.maxHP*.25&&!n.result&&(r.edge[3]=Td?.2:.16+.13*Math.sin(n.time*6.5)**8);let a=n.arrival;if(a&&!Td&&(r.split=yl(r.split,a.split||0)),a?.dark>.01){let f=e(a.spot.x,a.spot.y,a.spot.z);f&&(r.spot=[f.x,f.y,a.spot.r,a.dark])}let c=t.hp<=0&&n.result==="win"?xl(1,(n.time-(t.downAt??n.time))*3):0;if(c||t.burnt>0){let f=e(t.x,t.y+.7,t.z);f&&(r.spot=[f.x,f.y,xl(.6,1.5/f.far+.05),c?.62*c:.34*xl(1,t.burnt*3)])}return r}var{min:Ut,max:Ts,cos:vn,sin:De,floor:It,PI:pn}=Math,vl=16777215,KA=new Rc,he={},kt=new Map,bl=new Map,A0=[],ao=[],Jt,er,Vt,cf=[],lf=[],v_=[],Sl,Ml,of,$A=n=>"assets/"+n+".webp";function Ad(n){return n.colorSpace=qn,n.magFilter=bn,n.minFilter=ms,n.anisotropy=2,n.needsUpdate=!0,n}function fn(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=Ad(new yr(i));return v_.push(s),s}function dn(n,e,t,i,s){let r=n.clone();return r.repeat.set(i,s),r.offset.set(e,1-t-s),Ad(r)}async function __(n){for(let e=0;e<3;e++)try{return await KA.loadAsync($A(n))}catch(t){if(e===2)throw t;await new Promise(i=>setTimeout(i,300*(e+1)))}}var b_=Promise.all(["cases","stampgal","callgal",...["A","B","C","D","E","F"].map(n=>"recoil"+n),...Sd.map(n=>"act-"+n),...Ls,"jesse",...[...Ls,"jesse","amir"].map(n=>"run-"+n),"tlv","gags","show-elad","show-gal","reserve","planet","fling","miluim","band","amp","arena0","arena1","arena2","arena3","case9","shots","sasson","doors","rides","fx","sets","ev","bike","heel","cola","cans","cooler","side0","side1","side2","room09","loot"].map(async n=>{let e=Ad(await __(n));if(Ls.includes(n)||n==="jesse"||n==="reserve")for(let t=0;t<6;t++)he[n+t]=dn(e,t%3/3+.001,It(t/3)*.5+.001,1/3-.002,.498);else if(n.startsWith("show-"))for(let t=0;t<6;t++)he[n+t]=dn(e,t%3/3+.001,It(t/3)*.5+.001,1/3-.002,.498);else if(n==="gags"){he.gagArt=e.image;for(let t=0;t<9;t++)he["gag"+t]=dn(e,t%3/3+.002,It(t/3)/3+.002,1/3-.004,1/3-.004)}else if(n==="shots")for(let t=0;t<16;t++)he["s"+t]=dn(e,t%4*.25+.002,It(t/4)*.25+.002,.246,.246);else if(n==="sasson"){for(let t=0;t<16;t++)he["sasson"+t]=dn(e,t%5*.2+.001,It(t/5)*.25+.001,.198,.248);he.sweater=dn(e,.201,.751,.198,.248)}else if(n==="fx")he.atlas=zv(e.image);else if(n==="sets")for(let t=0;t<6;t++)he["set"+t]=dn(e,t%3/3+.001,It(t/3)*.5+.001,1/3-.002,.498);else if(n==="doors")for(let t=0;t<6;t++)he["door"+t]=dn(e,t%3/3+.001,It(t/3)*.5+.001,1/3-.002,.498);else if(n==="cans")for(let t=0;t<6;t++)he["can"+t]=dn(e,t%3/3+.002,It(t/3)*.5+.002,1/3-.004,.496);else if(n==="rides")for(let t=0;t<4;t++)he["ride"+t]=dn(e,t%2*.5+.001,It(t/2)*.5+.001,.498,.498);else if(n==="bike")for(let t=0;t<8;t++)he["bike"+t]=dn(e,t%4*.25+.001,It(t/4)*.5+.001,.248,.498);else if(n==="arena3")he.vista9=dn(e,.002,.004,.996,.49),he.wing9=dn(e,.002,.506,.996,.488);else if(n==="cases")for(let t=0;t<9;t++)he["case"+t]=dn(e,t%3/3+.001,It(t/3)/3+.001,1/3-.002,1/3-.002);else if(n.startsWith("recoil")||n==="heel"||n==="cola"||n==="stampgal"||n==="callgal"||n.startsWith("act-")||n==="fling"||n==="band"||n.startsWith("run-"))for(let t=0;t<8;t++){let i=t%4*.25+.001,s=It(t/4)*.5+.001;he[n+t]=dn(e,i,s,.248,.498),he[n+t+"L"]=dn(e,i+.248,s,-.248,.498)}else if(n==="tlv")for(let t=0;t<9;t++)he["wall"+(9+t)]=dn(e,t%3/3+.004,It(t/3)/3+.004,1/3-.008,1/3-.008);else if(n==="room09")he.conference=dn(e,.002,.006,.996,.488),he.skyline=dn(e,.002,.506,.996,.488);else if(n==="loot")for(let t=0;t<16;t++)he[t]=dn(e,t%4*.25+.002,It(t/4)*.25+.002,.246,.246);else if(n.startsWith("arena"))for(let t=0;t<3;t++)he["vista"+(+n.slice(-1)*3+t)]=dn(e,.002,t/3+.006,.996,1/3-.012);else if(n.startsWith("side"))for(let t=0;t<3;t++)he["wing"+(+n.slice(-1)*3+t)]=dn(e,.002,t/3+.008,.996,1/3-.016);else he[n]=e})).then(()=>!0).catch(()=>!1),jo=new Map;function E0(n){for(let e of n)jo.has(e)||jo.set(e,__("enter-"+e).then(t=>{if(jo.has(e)){Ad(t);for(let i=0;i<8;i++)he["enter-"+e+i]=dn(t,i%4*.25+.001,It(i/4)*.5+.001,.248,.498);S_("enter-"+e+0)}}).catch(()=>jo.delete(e)));return Promise.all(n.map(e=>jo.get(e)))}function S_(...n){if(er)for(let e of n)he[e]&&er.initTexture(he[e])}var jA={sean:["ev","ride0"],tal:["ride0","can0"],daniel:["bike0"],gal:["ride0","callgal0","reserve0"],michael:["gag0"],yariv:["jesse0","run-jesse0L"]};function QA(n){for(let e of[...jo.keys()])if(!n.includes(e)){jo.delete(e);for(let t=0;t<8;t++)he["enter-"+e+t]?.dispose(),delete he["enter-"+e+t]}}function Hn(n){let e=new At(n);return lf.push(e),e}function af(n,e,t,i,s,r=0){e.rotateY(r),e.translate(t,i,s),Sl.has(n)||Sl.set(n,[]),Sl.get(n).push(e)}function eE(n,e,t,i,s,r,o){af(n,new wt(s,r),e,t,i,o)}function M_(n,e,t,i=0){let s=e==="elad"?3.2:2.58,r={h:e,clock:Ut(t,4.36),age:Ts(0,t-s),activated:t>=s?1:-1};n.save(),l1(n,r,he.gagArt);let o=e==="jesse"?[0,1,2,3,4,5,4,3][It(t*4)%8]:a1(r),a=["gal","elad"].includes(e)?"show-"+e:e;e==="gal"&&r.age>.57&&(r.age<1.82?(a="callgal",o=[0,1,1,1,2,3,4,5,6,7][Ut(9,It((r.age-.57)*8))]):(a="reserve",o=[0,1,2,3,2,2,3,2,1,0][Ut(9,It((r.age-1.82)*7.5))])),e==="daniel"&&(a="band");let c=e==="daniel"?-8:e==="yariv"?0:-27,f=0;if(Sd.includes(e)&&t>1.07){a="act-"+e;let x=[0,0,1,1,2,1,2,2,3,3,3,3],p=[4,4,5,5,6,6,7,7,7,7,7,0,1,2,3,4,5,6,7,7,7,7,7,7,7,7];o=r.activated<0?x[Ut(11,It((t-1.07)*8))]:p[Ut(25,It(r.age*8))],(e==="michael"||e==="yaron")&&(f=39*Ts(0,De((t-s+.13)*5.2)),c+=f*.85)}if(e==="jesse"){if(t<.97&&!i)a="run-jesse",o=It(t*13)%8,c=-320+300*(1-(1-t/.97)**2);else if(i){o=[1,2,3,4,5,0][Ut(5,It((1-i)*6))],f=39*De(pn*i),n.font="bold 48px sans-serif",n.fillStyle="#ff7997";for(let x=0;x<3;x++)n.fillText("\u2665",57+x*92,106+19*De(8*i+x)-73*(1-i))}}let h=e==="daniel"||a==="callgal"||a==="run-jesse"||a.startsWith("act-")?4:3,u=he[a+o].image,d=u.width/h,m=u.height/2,l=e==="jesse"?338:e==="daniel"?345:e==="yariv"?354:378;n.imageSmoothingEnabled=!1,n.drawImage(u,o%h*d,It(o/h)*m,d,m,c,417-l-f-Qs(De(t*(e==="jesse"?7:5)))*6,l,l),n.restore()}function tE(n,e){let{color:t,base:i,wall:s,emblem:r,room:o}=n.data,a=Hn({color:t}),c=Hn({color:592664}),f=Hn({color:16775124}),h=Hn({color:i}),u=Hn({color:new $e(t).multiplyScalar(.34)}),d=Hn({color:3224650}),m=Hn({color:[12994303,898303,16725037,16756264,16728590,16717627,13998434,12333085,2871551,16742940][s]}),l=s===7?he.conference:he["vista"+s],x=fn(2048,2048,(I,C)=>{let w=C/2;I.fillStyle=i,I.fillRect(0,0,C,C);let E=I.createRadialGradient(w,w,60,w,w,994);E.addColorStop(0,"#00001582"),E.addColorStop(.69,"#09081938"),E.addColorStop(.91,"#01061e84"),E.addColorStop(1,"#000011ee"),I.fillStyle=E,I.fillRect(0,0,C,C);let L=[0,2,6,7].includes(s);for(let G=0;G<C;G+=L?48:192)for(let B=L?G/48%3*128-384:0;B<C;B+=L?384:192){let W=L?48:192,oe=L?384:192;if(I.fillStyle="rgba(0,0,23,"+Math.random()*.21+")",I.fillRect(B,G,oe,W),I.strokeStyle="#09081dba",I.lineWidth=3,I.strokeRect(B,G,oe,W),I.lineWidth=1,I.strokeStyle=t+"40",I.strokeRect(B+3,G+3,oe-6,W-6),!L)for(let ue of[8,184])for(let qe of[8,184])I.fillStyle="#060817b0",I.fillRect(B+ue,G+qe,5,5)}for(let G=0;G<51e3;G++)I.fillStyle=G%2?"#fffff408":"#00001714",I.fillRect(Math.random()*C,Math.random()*C,L?52:3,2);I.translate(w,w);for(let G=0;G<4;G++){I.rotate(pn/2),I.save(),I.beginPath(),I.moveTo(-w,-w),I.lineTo(w,-w),I.lineTo(0,0),I.closePath(),I.clip();let B=l.image;I.globalAlpha=.17,I.drawImage(B,0,(1-l.offset.y-l.repeat.y)*B.height,B.width,l.repeat.y*B.height,-w,-90,C,-w+90),I.restore();for(let W of n.room.terrain){if(G||W.style!=="post")continue;let oe=W.x*w/n.room.w,ue=W.z*w/n.room.h,qe=I.createRadialGradient(ue,-oe,0,ue,-oe,300);qe.addColorStop(0,t+"85"),qe.addColorStop(.32,t+"2a"),qe.addColorStop(1,t+"00"),I.fillStyle=qe,I.fillRect(ue-300,-oe-300,600,600)}for(let[W,oe]of[[655,5],[670,2],[729,9]])I.fillStyle=t+"b0",I.fillRect(-W,-W,2*W,oe);I.fillStyle=t+"80";for(let W=-590;W<620;W+=41)I.fillRect(W,-704,23,7);I.font="35px Code",I.fillStyle="#fff5ce8c",I.textAlign="center",I.fillText(o.toUpperCase(),0,-574)}if(s===0||s===6){I.fillStyle=s?"#68132dbc":"#400c61c4",I.fillRect(-198,-C,396,2*C);for(let G of[-1,1])I.fillStyle=t+"9b",I.fillRect(G*188,-C,4,2*C),I.fillRect(G*180,-C,2,2*C)}s===8&&(I.strokeStyle="#f5dfff95",I.lineWidth=5,I.strokeRect(-533,-582,1066,1164),I.fillRect(-2,-582,4,1164));for(let[G,B,W]of[[477,.55,5],[461,.49,2],[405,.52,15],[226,.78,6],[212,.41,2]])I.globalAlpha=B,I.strokeStyle=t,I.lineWidth=W,I.setLineDash(G===405?[4,35.76]:[]),I.beginPath(),I.arc(0,0,G,0,2*pn),I.stroke();let k=he[r],U=k.image;I.globalAlpha=.43,I.drawImage(U,U.width*k.offset.x,U.height*(1-k.offset.y-k.repeat.y),U.width*k.repeat.x,U.height*k.repeat.y,-148,-148,296,296)});x.anisotropy=8;let p=Hn({map:x});af(p,new wt(10,10).rotateX(-pn/2),0,0,0);let g=s===4?he.amp:l,v=Hn({map:s===7?he.skyline:he["wing"+s],color:15130868}),S=Hn({map:g}),_=s===2,A=fn(128,300,I=>{let C=I.createLinearGradient(0,0,0,300);C.addColorStop(0,_?"#3aaefe":"#0a0816"),C.addColorStop(1,_?"#cdfaff":i),I.fillStyle=C,I.fillRect(0,0,128,300)}),M=Hn({map:A});af(M,new wt(12,12).rotateX(pn/2),0,4.42,0);let y=Hn({map:he[r],transparent:!0,alphaTest:.12});if(ao=[],s===0){let I=a.color.clone(),C=m.color.clone(),w=!1;ao.push(E=>{let L=n.host.reserve;L!==w&&(w=L,S.map=L?he.miluim:g,v.color.setHex(L?9350022:15130868),p.color.setHex(L?10010752:16777215),L?(a.color.setHex(16756023),m.color.setHex(15803938)):(a.color.copy(I),m.color.copy(C)));let k=1+Math.max(0,1-Qs(n.host.change-.49)*4)**2*.85;S.color.setScalar(k),L&&m.color.setRGB(.69+.3*De(E*11),.035,.02)})}if(s===4){let I=[-1,1].map(C=>{let w=[];for(let E=0;E<5;E++){let L=new je(new Ct(.069,1,.046),Hn({color:E%2?16759863:16724849}));L.position.set(C*(2.73+.106*E),.85,-4.71),cf.push(L.geometry),e.add(L),w.push(L)}return w});ao.push(C=>{let w=(n.host.pulse/.31)**1.7;S.color.setRGB(.8+.38*w,.71+.32*w,.77+.37*w),m.color.setRGB(1,.03+.36*w,.15+.66*w);for(let E of I)E.forEach((L,k)=>{let U=L.scale.y=.08+(.22+w*.66)*(.6+.4*De(C*10+k*2.1));L.position.y=.36+U*.5})})}let b=fn(2048,72,()=>{});of={tex:b,last:""};let N=Hn({map:b});for(let I=0;I<4;I++){let w=function(k,U,G,B,W,oe){eE(k,U*vn(C)+B*De(C),G,-U*De(C)+B*vn(C),W,oe,C)},E=function(k,U,G,B,W,oe,ue){af(k,new Ct(W,oe,ue),U*vn(C)+B*De(C),G,-U*De(C)+B*vn(C),C)},L=function(k,U,G,B,W,oe,ue=W,qe=12){af(k,new Gt(ue,W,oe,qe),U*vn(C)+B*De(C),G,-U*De(C)+B*vn(C),C)},C=I*pn/2;w(I?v:S,0,2.15,-5,10,3.94),w(M,0,4.21,-5.01,10,.55),E(c,0,.138,-4.89,10,.32,.23),E(u,0,.285,-4.82,10,.045,.22),E(a,0,.175,-4.747,10,.032,.06),E(m,0,.045,-4.76,10,.045,.11),E(c,0,4.13,-4.91,10,.36,.29),E(u,0,3.96,-4.86,10,.07,.3),E(a,0,3.92,-4.735,10,.029,.07),w(N,0,4.142,-4.755,9.32,.295);for(let k of[-4.65,4.65]){E(c,k,2.12,-4.753,.51,4.24,.47),E(h,k,2.1,-4.706,.42,4.2,.49),E(u,k,2.1,-4.46,.27,4,.06),E(a,k,2.1,-4.42,.048,4,.03);for(let U of[.22,.59,3.67,4.03])E(u,k,U,-4.7,.62,.17,.66),E(a,k,U+.072,-4.69,.64,.017,.67)}if(I===2){let k=Hn({map:he["wall"+[9,11,17,11,16,15,12,10,17,11][s]]});E(c,0,1.58,-4.93,2.81,2.89,.19),w(k,0,1.61,-4.826,2.48,2.54);for(let U of[-1.29,1.29])E(a,U,1.61,-4.804,.054,2.65,.08);E(u,0,2.95,-4.806,2.82,.15,.08),E(a,0,2.96,-4.749,1.95,.04,.04)}if(I%2)for(let k of[-1,1]){let U=k*2.68;if(s===2){L(c,U,3.31,-4.73,.027,1.57),L(c,U,2.47,-4.73,.28,.19,.09),L(m,U,1.68,-4.73,.28,1.49);for(let G of[1.09,2.22])L(a,U,G,-4.73,.292,.07);w(y,U,1.68,-4.44,.42,.42)}else if(s===0||s===6||s===7){L(u,U,.34,-4.74,.37,.68,.28),L(h,U,.93,-4.74,.28,.55,.38);for(let G of[.09,.67,1.21])L(a,U,G,-4.74,.402,.061);if(s===0||s===7)w(Hn({map:he[15],transparent:!0,alphaTest:.08}),U,1.88,-4.64,1.62,1.62);else for(let G=0;G<3;G++)for(let B=0;B<3-G;B++){let W=U+.22*(B-1+.5*G),oe=1.25+G*.25;L(f,W,oe+.065,-4.67,.014,.13),L(a,W,oe+.19,-4.67,.04,.12,.109)}}else if(s===1||s===3){for(let B of[.22,.42,2.44,2.6])L(B===.42||B===2.44?a:u,U,B,-4.81,.46,.14);for(let B of[-.42,.42])E(d,U+B,1.42,-4.71,.064,2,.1);let G=new Zt(new Xt({map:he[s===3?"gag0":10],transparent:!0}));lf.push(G.material),e.add(G),G.scale.setScalar(.89),G.position.set(U*vn(C)-4.65*De(C),1.46,-U*De(C)-4.65*vn(C)),ao.push(B=>{G.position.y=1.46+.2*De(B*2.4+U),G.material.rotation=.14*De(B*3+C)})}else if(s===4||s===5||s===9){E(d,U,1.85,-4.85,.27,3.83,.31);for(let G of[.39,.65,2.9,3.5])E(c,U,G,-4.76,.38,.14,.39);E(a,U,1.78,-4.674,.08,2.15,.04)}}if(s===2||s===8)for(let k=0;k<3;k++)E([m,f,m][k],0,.43+.22*k,-4.55,9.36,.045,.045);if(s===4||s===5||s===9){E(c,0,.43,-4.76,9.55,.43,.49),E(a,0,.59,-4.498,9.55,.035,.024);for(let k=0;k<7;k++){let U=new Zt(new Xt({map:he[s===4?3:s===9?"s2":5],transparent:!0}));lf.push(U.material),e.add(U),U.scale.setScalar(.44),ao.push(G=>{let B=(k*1.19+G*.94)%8.33-4.165;U.position.set(B*vn(C)-4.67*De(C),.83+(s===4?Ts(0,De(B*3))**6*.75:0),-B*De(C)-4.67*vn(C))})}}if(s===6||s===0)for(let k of[-3.74,3.74]){L(u,k,3.76,-4.59,.026,1.08);for(let U=0;U<3;U++)L(U===1?f:a,k,3.04-.12*U,-4.59,.22-.056*U,.13)}if(s===8)for(let k of[-3.95,-3.43,3.43,3.95]){E(m,k,2.16,-4.82,.057,3.26,.15);for(let U=0;U<7;U++)E(f,k,1+U*.39,-4.732,.08,.088,.04)}if(!_)for(let k of[-3.8,-1.72,1.72,3.8])E(c,k,4.26,-2.31,.35,.25,5.3),E(u,k,4.11,-2.31,.38,.09,5.3),E(a,k,4.05,-2.31,.108,.04,5.3)}let P=fn(64,64,I=>{let C=I.createRadialGradient(32,32,0,32,32,32);C.addColorStop(0,"#ffffff"),C.addColorStop(.18,"#ffffff80"),C.addColorStop(1,"#ffffff00"),I.fillStyle=C,I.fillRect(0,0,64,64)});A0=[],delete he.area,delete he.mark,delete he.lane;for(let I=0;I<88;I++){let C=I<16,w=new Zt(new Xt({map:P,color:t,blending:mt,transparent:!0,depthWrite:!1})),E=I*pn/8,L=C?4.37*vn(E):Math.random()*9-4.5,k=C?4.37*De(E):Math.random()*9-4.5;lf.push(w.material),e.add(w),w.position.set(L,0,k),w.scale.setScalar(C?.98:.02+Math.random()*.048),A0.push(w)}for(let[I,C]of Sl){let w=al(C),E=new je(w,I);e.add(E),cf.push(w);for(let L of C)L.dispose()}Sl.clear()}function R0(n){er||(er=new ad({canvas:document.querySelector("#world"),antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"}),er.setPixelRatio(1)),nE(),Jt=new xr,Jt.background=new $e(n.data.base),Vt=new Bn(67,1,.025,65),Vt.rotation.order="YXZ",T_();let e=(...s)=>n.director||n.foes.some(r=>r.type==="amir"||s.includes(r.type));e("yariv")&&t_(fn,he,n.data.id==="yariv"?8:"Spare");let t=new ut;Sl=new Map,tE(n,t),Jt.add(t),t.scale.set(n.room.w/5,1.83,n.room.h/5),Jt.fog=n.tune.haze?new Wa(11450825,1.6,11.5):new Wa(new $e(n.data.base).multiplyScalar(.47),8.4,38),n.tune.haze&&Jt.background.setHex(11450825),Ml=fn(64,64,s=>{let r=s.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"#000118ed"),r.addColorStop(1,"#00011800"),s.fillStyle=r,s.fillRect(0,0,64,64)});for(let s=0;s<2;s++)he["chord"+s]=fn(512,224,r=>K1(r,s));he.fire=fn(64,64,s=>{let r=s.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,"#ffffff"),r.addColorStop(.34,"#ffff9e"),r.addColorStop(.48,"#ff4d13"),r.addColorStop(1,"#ea0a0000"),s.fillStyle=r,s.fillRect(0,0,64,64)}),he.ring=fn(128,128,s=>{s.strokeStyle="#fff",s.lineWidth=5,s.beginPath(),s.arc(64,64,56,0,2*pn),s.stroke()}),e_(fn,he),c_(fn,he),hv(fn,he),Fv(fn,he),kv(fn,he),he.paw=fn(256,256,s=>va(s,128,128,127)),e("yehuda","yariv")&&(he.certificate=fn(640,480,s=>_0(s,!1)),he.approved=fn(640,480,s=>_0(s,!0))),wv(n,{scene:Jt,mat:Hn,maps:he,surface:cf,canvas:fn,machines:ao,shadows:Ml}),Qv(n,{scene:Jt,mat:Hn,maps:he,surface:cf,canvas:fn,machines:ao,shadows:Ml}),_l=Dv(Jt,he.atlas);let i=n.foes.map(s=>s.type);QA(i),n.arrival&&(Av(fn,he),E0(i),S_("atlas","set0","door0","spark","ring",...i.flatMap(s=>["enter-"+s+0,s+0,"act-"+s+0,...jA[s]||[]]))),w_=d_(Jt,matchMedia("(pointer:coarse)").matches?2:4)}var w_,_l;function nE(){if(Jt){for(let n of kt.values())E_(n);kt.clear(),bl.clear(),_l?.dispose();for(let n of Object.keys(he))n.startsWith("plate:")&&delete he[n];for(let n of[v_,lf,cf]){for(let e of n)e.dispose();n.length=0}Jt.clear()}}function T_(){if(!er)return;let n=innerWidth/innerHeight,e=Ut(matchMedia("(pointer:coarse)").matches?920:1260,Math.round(innerHeight*Ut(1.6,devicePixelRatio)));er.setSize(Math.round(e*n),e,!1),Vt.aspect=n,Vt.baseFov=Vt.fov=Ts(59,Ut(98,66*Math.pow(1.62/n,.5))),Vt.updateProjectionMatrix()}window.addEventListener("resize",T_);var iE=new H;function A_(n){return iE.set(n.x,n.y+(n.small?1.15:1.63),n.z).project(Vt)}var rf=new H;function sE(n,e,t){let i=rf.set(n,e,t).distanceTo(Vt.position);return rf.project(Vt),rf.z<1?{x:rf.x/2+.5,y:rf.y/2+.5,far:i}:null}function ff(){return Math.atan(Math.tan(Vt.fov*pn/360)*Vt.aspect)}function E_(n){n.traverse(e=>{e.material?.dispose(),e.isSprite||e.geometry?.dispose()}),Jt.remove(n)}function Qo(n,e){let t=new Zt(new Xt({map:e,transparent:!0,depthWrite:!1,alphaTest:.045}));return n.add(t),t}var T0=new $e,rE=new $e;function oE(n,e,t,i,s,r){n.aura||(n.aura=Qo(n,he.halo),n.aura.material.blending=mt,n.aura.renderOrder=0,n.aura.material.color.set(e.data?.color||"#ffffff"));let o=n.aura,a=e.burnt>0?16751150:e.exposed>0?3135743:e.wind>0?16719928:0;T0.set(e.data?.color||"#ffffff"),a&&T0.setHex(a),o.material.color.lerp(rE.copy(T0),.2),o.material.opacity=r?0:(a?.42:e.enraged?.34:.2)+.05*De(t*(e.enraged?9:3))+(e.wind>0?.3*i:0),o.position.y=n.s.position.y,o.scale.setScalar(s*(1.36+(e.wind>0?.3*i:0)))}function Hi(n,e,t,i){let s=new je(new wt(1,1),new At({map:e,transparent:!0,opacity:i,depthWrite:!1,color:t}));return s.rotation.x=-pn/2,n.add(s),s}function C0(n){return bl.has(n)||bl.set(n,fn(384,128,e=>{e.font="italic 92px Impactful",e.lineWidth=17,e.lineJoin="round",e.textAlign="center",e.strokeStyle="#130d24",e.strokeText(n,191,103,344),e.fillStyle=n.startsWith("\u2212")?"#fff2ca":"#ffdf39",e.fillText(n,191,103,344)})),bl.get(n)}function aE(n){let{host:e,data:t,time:i}=n,s=n.director?"Wave "+n.director.wave+"  \u2022  "+(n.director.title||"Checking for new mail"):e.wind?e.label:e.reserve?"Miluim \u2022 Available on Teams":e.type==="gal"?"I report directly to myself":e.enraged?t.title:t.room,r=It(i*10);if(of.last===r)return;of.last=r;let o=of.tex.image.getContext("2d");o.fillStyle=e.wind?"#a70923":"#090818",o.fillRect(0,0,2048,72),o.font="50px Display",o.textAlign="center",o.fillStyle=e.wind?"#fff6e5":t.color;for(let a=-(r*8%1024);a<2500;a+=1024)o.fillText("\u2726    "+(n.director?"INBOX ZERO":n.foes.map(c=>c.type).join(" + ").toUpperCase())+"    /    "+s.toUpperCase()+"    \u2726",a,55,928);of.tex.needsUpdate=!0}function lE(n){return fn(n?384:128,n?384:512,(e,t,i)=>{if(e.fillStyle="#ff1232a6",e.strokeStyle="#ffb288",e.lineWidth=n?9:7,n)e.beginPath(),e.arc(t/2,i/2,t*.476,0,2*pn),e.fill(),e.stroke(),e.save(),e.translate(t/2,i/2),e.rotate(-.23),e.fillStyle="#fff4df",e.font="68px Impactful",e.textAlign="center",e.fillText("DENIED",0,29),e.strokeRect(-110,-55,220,106),e.restore();else{e.fillRect(0,0,t,i),e.strokeRect(3,2,t-6,i-4);for(let s=0;s<10;s++)e.beginPath(),e.moveTo(20,s*54),e.lineTo(64,s*54+25),e.lineTo(108,s*54),e.stroke()}})}function cE(n,e){return bl.get("~"+n)||bl.set("~"+n,fn(256,96,t=>{t.font=/[א-ת]/.test(n)?"700 78px Hebrew":"84px Impactful",t.textAlign="center",t.textBaseline="middle",t.fillStyle=e,t.shadowColor=e,t.shadowBlur=9,t.fillText(n,128,51,240)})).get("~"+n)}function fE(n,e,t,i){let{sasson:s,time:r}=n,o=1.3,a=s.mode==="entrance";if(a&&(s.t<Pt.smoke+.25&&t(s.host),i(s.show,()=>Bv(he)).sync(s,n.p,Vt,o),s.t<Pt.reveal))return;let c=Gv(s,r),h=s.speed>.4&&!s.wind?.05*Qs(De(s.stride*2.5)):.012*De(r*5),u=s.wind>0?1-s.wind/s.delay:0,d=s.mode==="out"?.5*De(pn*Ut(1,(r-s.outAt)/.42)):0,m=e(s,"sasson"+c,s.y+o*.469+h+d,o,{ground:!0,rot:s.mode==="strip"&&s.look==="sweater"?.05*De(r*70):0});m.s.scale.y*=1-.05*u;let l=s.hit/.089;m.s.material.color.setRGB(1+l*1.9,1-l*.2,1-l*.3),m.s.renderOrder=a?8:1;let x=Ke(n.room,s.x,s.z,0,s.y+.05);m.sh.position.y=x+.02,m.sh.scale.set(.72,.42,1),m.mark||(m.mark=Hi(m,he.ring,16760146,.95),m.tag=Qo(m,C0("SASSON")),m.tag.scale.set(.93,.31,1)),m.mark.visible=s.mode==="fight",m.mark.position.y=x+.025,m.mark.scale.setScalar(s.wind?1.5-.5*u:1),m.mark.material.color.setHex(s.wind?16201767:16760146),m.tag.visible=s.mode!=="strip"&&!(a&&s.t<Pt.hello),m.tag.position.y=s.y+1.2+h,m.tag.renderOrder=a?8:1}function hE(n,e){let{jesse:t,p:i,time:s}=n,{mark:r,mode:o,from:a,to:c,t:f}=t,h=o==="run",u=o==="pounce",d=o==="warn",m=(c.x-a.x)*vn(i.a)+(c.z-a.z)*De(i.a)<0,l=h?"run-jesse"+It(s*15)%8+(m?"L":""):d?"jesse1":u?f<.69?"jesse2":"jesse3":o==="sit"||f<.38?"jesse4":It(s*5)%2?"jesse0":"jesse5",x=h?1.43:u?1.13:1.15,p=Math.hypot(t.x-i.x,t.z-i.z),g=Ut(1,Ts(0,(p-.48)/1.05)),v=h?.04*Qs(De(s*13)):d?.036*Qs(De(f*pn*3)):.014*De(s*7),S=e(t,l,t.y+x*(h?.37:.44)+v,x,{ground:!0,alpha:g,rot:u?.19*t.side*De(f*pn):0});d&&(S.s.scale.y*=1-.12*f),u&&(S.s.scale.x*=1+.07*De(pn*f));let _=Ke(n.room,t.x,t.z);S.sh.position.y=_+.021,S.sh.material.opacity=.74/(1+Ts(0,t.y-_)),S.paw||(S.paw=Hi(S,he.paw,vl,.88),S.timer=Hi(S,he.ring,16759019,1),S.paw.renderOrder=1,S.timer.renderOrder=2,S.tag=Qo(S,C0("JESSE")),S.tag.scale.set(.93,.31,1)),S.tag.visible=!u&&g>.68&&p>2,S.tag.position.y=t.y+1.24+v,S.paw.visible=S.timer.visible=!!r,r&&(S.paw.position.set(r.x-t.x,r.y+.047,r.z-t.z),S.paw.rotation.z=i.a,S.paw.scale.setScalar(r.r*2),S.timer.position.copy(S.paw.position),S.timer.position.y+=.01,S.timer.scale.setScalar(r.r*(2.25+.7*Lf(t))),S.paw.material.opacity=.77+.19*De(s*17))}function Ed(n){let{p:e,time:t}=n,i=n.shake*(Math.random()-.5),s=(n.impact/.45)**2,r=De(pn*n.rush/.235),o=(n.introTime||0)/.86,a=o*o*(3-2*o),c=Vt.baseFov+a*9+r*7+s*3.6-n.focus*11.7+n.bolt*9+(n.gun?1.04:.34)*n.recoil-Vt.baseFov*.2*(n.arrival?.zoom||0);Qs(Vt.fov-c)>.015&&(Vt.fov=c,Vt.updateProjectionMatrix()),Vt.position.set(e.x,e.y+.865,e.z),Vt.rotation.set(e.pitch,-e.a,i*.28+n.roll+.073*s*n.thump,"YXZ"),a&&(Vt.position.x-=1.55*a,Vt.position.y+=4.48*a,Vt.position.z+=5.12*a,Vt.rotation.x-=.47*a,Vt.rotation.y-=.15*a),Vt.updateMatrixWorld(),aE(n);for(let l of ao)l(t);A0.forEach((l,x)=>{l.position.y=x<16?.25:(t*.26+x*.851)%3.8,l.material.opacity=(.62+De(x*7+t*(x<16?3:1.9))*.27)*(x<16?.36:.88)});for(let l of n.traces)uE(n,l.x,l.y,l.z,l.color,l.bolt);n.traces.length=0;let f=new Set;_l.begin(e,n.boss);function h(l,x,p,g,v={}){let S=kt.get(l);return S||(S=new ut,kt.set(l,S),Jt.add(S),S.s=Qo(S,he[x]),v.ground&&(S.sh=Hi(S,Ml,vl,.78)),v.ring&&(S.ring=Hi(S,he.ring,v.ring,.95))),f.add(l),S.position.set(l.x,0,l.z),S.s.position.y=p,S.s.scale.setScalar(g),S.s.material.map=he[x],S.s.material.rotation=v.rot||0,S.sh&&(S.sh.position.y=.007,S.sh.scale.set(g*.84,g*.52,1)),S.ring&&(S.ring.position.y=.014,S.ring.scale.setScalar(g*(1+.06*De(t*6)))),S.s.material.color.set(v.color||vl),S.s.material.opacity=v.alpha??1,S}function u(l,x,p){let g=kt.get(l);if(!g){g=new ut,Jt.add(g),kt.set(l,g);let v=l.r?"mark":"lane";if(he[v]||(he[v]=lE(l.r)),g.base=Hi(g,he[v],vl,.85),g.base.scale.set(l.r?l.r*2:l.w,l.r?l.r*2:l.d,1),l.r){if(g.flash=Hi(g,he.ring,16771728,.9),l.id!=="stamp"&&(he.area||(he.area=fn(256,256,S=>{S.fillStyle="#ff1739b0",S.strokeStyle="#ffa987",S.lineWidth=8,S.beginPath(),S.arc(128,128,123,0,2*pn),S.fill(),S.stroke()})),g.base.material.map=he.area),l.id==="stamp"){g.plunger=[];for(let[S,_,A,M,y]of[[1.37,1.37,.12,.18,3476e3],[1.38,1.37,.26,.11,16762198],[1.37,.86,.51,.44,12324900],[.84,.32,.86,.26,16529456],[.31,.35,1.21,.67,9703470],[.46,.59,1.6,.32,14821411],[.6,.4,1.86,.22,16207679],[.41,.24,1.99,.08,16561744]]){let b=new je(new Gt(_,S,M,20),new At({color:y}));b.userData.height=A,g.add(b),g.plunger.push(b)}}}else g.rotation.y=-l.a;g.position.set(l.x,.034+(l.y||0),l.z),a_(g,l,he)}if(f.add(l),l_(n,g,l,x,p),g.plunger){let v=Math.hypot(l.x-n.p.x,l.z-n.p.z);for(let S of g.plunger)S.position.y=S.userData.height+(p?(1-x)**2*13:x**1.8*64),S.visible=v>1.56&&S.position.y<4.2}g.base.material.opacity=p?x:.77+.21*De(t*23),p&&(g.base.position.y=(1-x)*.27,g.base.material.blending=mt),g.flash&&(g.flash.scale.setScalar(l.r*(p?3.8-x:2.24)),g.flash.position.y=p?.15:.39,g.flash.material.opacity=p?x:.59+.27*De(12*t))}for(let l of n.room.blocks)if(l.drop){let x=t-l.at,p=h(l,l.loot,.52+.075*De(x*4.7)+.51*De(pn*Ut(1,x*2)),.62,{rot:.11*De(x*3),ground:!0,ring:l.loot?5701631:16736330});p.s.renderOrder=3}for(let l of n.hazards){let x=kt.get(l);x||(x=new ut,Jt.add(x),kt.set(l,x),x.map=Hi(x,he.puddle,vl,.9),x.position.set(l.x,l.y+.045,l.z)),f.add(l),x.map.scale.setScalar(l.r*2.2*Ut(1,(l.life-l.ttl)*9)),x.map.material.opacity=Ut(.9,l.ttl)}for(let l of n.foes)!l.ghost&&l!==n.sasson&&n.as(l,()=>d(l));function d(l){let x=!!l.downAt,p=x?Ut(1.04,t-l.downAt):0;for(let L of l.zones)u(L,l.wind/l.delay,!1);if(l.preview){let L=kt.get(l.preview);L||(L=uv(he),Jt.add(L),kt.set(l.preview,L)),f.add(l.preview),L.sync(n,l,t)}let g=2.04,v=1-(l.wind/l.delay||0),S=l.type,_=l.anim>0?Ut(5,2+It((.69-l.anim)*6.1)):l.wind>0?It(v*2.88):0;if(l.type==="gal")l.change?(S="callgal",_=(l.change>.49?l.reserve:!l.reserve)?[7,6,5,4,3,2,1,0][Ut(7,It((1.26-l.change)*5.18)+(l.change<=.49?1:0))]:l.change>.49?l.change>1.04?0:l.change>.73?1:l.change>.61?2:3:l.change>.355?4:l.change>.225?5:l.change>.116?6:7):l.reserve?(S="reserve",_=l.muzzle?3:l.wind?v>.44?2:1:l.recover>.28?2:l.recover?1:0):l.move==="stamp"||!l.move?(S="stampgal",_=l.wind?v<.18?0:v<.34?1:v<.51?2:v<.923?3:4:l.anim>.599?5:l.anim>.382?6:l.anim?7:0,_===3&&(g*=1.14)):_=l.wind?v>.6?2:1:l.anim?l.anim>.41?3:4:0,l.change&&(g*=1+.12*Math.exp(-((l.change-.49)**2)/.008));else if(l.type==="daniel")S="band",_=J1(l,v),_>=4&&(g*=1.12),g+=l.pulse*.18;else if(l.type==="elad")S="fling",l.wind?_=v<.16?0:v<.44?1:v<.89?2:3:l.release?_=l.release>.17?4:l.release>.079?5:6:l.recover>.58?_=3:_=l.recover||n.shots.some(L=>L.disc&&L.owner===l)?7:0;else if(Sd.includes(l.type)){if(S="act-"+l.type,_=i_(l,v),l.move==="fetch"&&!x)if(l.wind){if(_=v<.22?0:1,v>.4){let L=l.toy??={};L.x=l.x+vn(l.aim)*.62,L.z=l.z+De(l.aim)*.62,h(L,"tennis",l.y+.2+.62*Qs(De((v-.4)*13)),.3).s.renderOrder=3}}else(l.strike||l.recover)&&(S="yariv",_=l.strike||l.recover>.45?4:0);l.type==="tal"&&!(l.burnt>0)&&(l.move==="cans"||!l.wind&&!l.recover)&&(S="cola",_=n_(l,v))}if(l.flight&&!x)S="run-"+l.type+(l.reserve?6:2)+(l.dir<0?"L":"");else if(!l.wind&&!l.recover&&!l.change&&l.speed>.4){let L=l.type==="gal"?It(l.stride*7)%4+(l.reserve?4:0):It(l.stride*8)%8;S="run-"+l.type+L+(l.dir<0?"L":"")}else S+=_;l.wind>0&&(g*=1+.064*v);let A=s_(l,v,t,_),M=l.wind||l.change||l.rush||l.muzzle||l.strike||l.release||l.pulse||l.flight||l.type==="daniel"&&l.recover,y=l.flinch>0&&!M,b=!x&&l.burnt>0;if(x||y||b){let L=["gal","reserve","elad","daniel","michael","sean","yehuda","tal","yaron","yariv","amir"].indexOf(l.reserve?"reserve":l.type),k=b?3:x?p<.09?0:p<.23?1:p<.545?2:3:l.flinch>.126?1:0;S="recoil"+"ABCDEF"[It(L/2)]+(L%2*4+k),g=1.91*(b?1:x?1+.068*De(Ut(1,p*3.5)*pn)-.13*p:1)}let N=null;l.type==="yariv"&&(x||y||b||!M&&l.heel>0)&&(N=x?D1(t-l.downAt):b?[7,0,.035*De(t*5)]:z1(l),S="heel"+N[0],g=2.04),l.type==="tal"&&(b||x&&p>=.545)&&(S="cola7",g=2.04);let P=n.arrival&&l===n.boss&&!l.change&&he[n.arrival.pose?.key]?n.arrival.pose:null;P&&(S=P.key,g=2.04*(f0[l.type]&&S.startsWith("enter")?f0[l.type]:1)),g*=n.tune.size;let I=P?P.up:N?N[1]:x?.61*Ts(0,De(Ut(1,p/.545)*pn))+.073*Ts(0,De((p-.545)*17))*(p>.545?1:0):A.up,C=n.result==="lose"&&!x?Qs(De(t*7.5)):0,w=h(l,S,g*.478+I+.17*C,g,{ground:!0,ring:l.enraged?16723798:16760146,rot:P?P.rot:N?N[2]:x?.125*De(p*11)*l.turn:A.tilt+(C?.07*De(t*7.5):0),alpha:1});if(w.position.y=l.y,x&&n.result!=="win"&&(w.s.material.opacity=Ut(1,Ts(.42,2.2-p*1.7))),l.flight){let L=Ke(n.room,l.x,l.z,0,l.y)-l.y;w.sh.position.y=L+.02,w.ring.position.y=L+.025,w.s.material.rotation=r_(l)}else w.sh.position.y=.018,w.ring.position.y=.021;let E=l.hit/.089;if(w.s.material.color.setRGB(1+E*1.98,1-E*.21,1-E*.31),P?(w.s.scale.x*=P.sx,w.s.scale.y*=P.sy,w.s.position.y+=g*.478*(P.sy-1),P.tint&&w.s.material.color.setRGB(...P.tint),w.sh.scale.multiplyScalar(1/(1+P.up*.7)),w.ring.visible=!1):x||(w.ring.visible=!0,w.s.scale.y*=1+A.scale,w.s.scale.x*=1-A.scale*.59),oE(w,l,t,v,g,x),E&&!x&&(w.position.x+=De(e.a)*E*.11,w.position.z-=vn(e.a)*E*.11,w.s.material.rotation+=.07*E*(n.rounds%2?1:-1)),b)for(let L=0;L<3;L++){let k=t*4.2+L*2.094,U=(l.stars??=[{},{},{}])[L];U.x=l.x+vn(k)*.52,U.z=l.z+De(k)*.52,h(U,"spark",l.y+1.28+.06*De(t*7+L),.2+.04*De(t*13+L*2),{rot:k}).s.renderOrder=De(k)>0?4:0}if(w.ring.material.color.setHex(l.exposed?4653047:l.wind?16201767:l.enraged?16723798:16760146),l.wind&&w.ring.scale.setScalar(g*(1.44-.59*v)),!x&&l.echo)for(let L of l.echo){let k=1-(t-L.at)/.165;if(k<=0)continue;let U=h(L,S,w.s.position.y,g*(.86+k*.12),{alpha:k*.34,color:16742208});U.s.renderOrder=0}if(w.s.renderOrder=1,l.rush&&!x&&w.s.scale.multiplyScalar(1.05),(x||n.arrival)&&(w.ring.visible=!1),l.change&&!x?(w.wipe||(w.wipe=Hi(w,he.ring,16768359,.92),w.wipe.scale.setScalar(1.85)),w.wipe.visible=l.change<.87,w.wipe.position.y=(.87-l.change)*2.32,w.wipe.material.opacity=Ut(1,l.change*4)):w.wipe&&(w.wipe.visible=!1),f_(n,w,v,he),(l.move==="papers"||w.copies)&&Jv(w,l,v,he),l.reserve&&(l.wind||l.muzzle)&&!n.result){w.sight||(w.sight=new je(new Ct(.014,.014,1),new At({color:16725296,transparent:!0,depthWrite:!1})),w.add(w.sight),w.flash=Qo(w,he.fire),w.flash.renderOrder=3);let L=-.54*vn(l.aim)+.17*De(l.aim),k=-.54*De(l.aim)-.17*vn(l.aim),U=l.target.x-l.x-L,G=l.target.z-l.z-k,B=w.sight;B.visible=!!l.wind&&v>.44,B.position.set(L+U*.44,1,k+G*.44),B.scale.z=.88*Math.hypot(U,G),B.rotation.y=Math.atan2(U,G),B.material.opacity=.4+.25*De(t*32)+.26*v,w.flash.visible=!0,w.flash.position.set(L,1.04,k),w.flash.scale.setScalar(l.muzzle?.57:.16+.085*v)}else w.sight&&(w.sight.visible=w.flash.visible=!1)}n.arrival&&Ev(n.arrival,{put:h,flat:Hi,plate:cE,maps:he,clouds:_l,rendered:kt,wanted:f,scene:Jt}),n.jesse&&hE(n,h);let m=(l,x)=>{let p=kt.get(l);return p||(p=x(),Jt.add(p),kt.set(l,p)),f.add(l),p.sync(l,t),p};n.sasson&&fE(n,h,l=>n.as(l,()=>d(l)),(l,x)=>{let p=kt.get(l);return p||(p=x(),Jt.add(p),kt.set(l,p)),f.add(l),p});for(let l of n.shots){if(l.gone)continue;let x=ma(n,l);if(x?.path){l.road??={};let I=kt.get(l.road);I||(I=Uv(he),Jt.add(I),kt.set(l.road,I)),f.add(l.road),I.sync(n,l,t)}if(l.doomed=!!x?.hit,l.ring){m(l,()=>pv(he));continue}let p=Ke(n.room,l.x,l.z,0,l.y);if(l.wave){let I=h(l,l.icon,l.y+.055*De(t*12),1.44,{rot:.125*De(l.age*8),ground:!0});I.sh.position.y=p+.02,I.s.scale.y*=.46,I.s.renderOrder=3;continue}if(l.paper||l.disc||l.tracer){let I=kt.get(l);I||(I=l.paper?Kv(he,Ml):jv(l,he,Ml),Jt.add(I),kt.set(l,I)),f.add(l),I.sync(l,Vt);continue}if(l.lob){l.spot??={};let I=kt.get(l.spot);I||(I=dv(he),Jt.add(I),kt.set(l.spot,I)),f.add(l.spot),I.sync(l,t)}let g=Mr(l),v=g===Ht.back,S=Math.hypot(l.x-e.x,l.z-e.z),_=l.ball?.34:l.hatch?.52:l.icon===11?.65:l.gold?.42:l.icon==="envelope"&&!l.mail?.64:.54,A=(l.size??_)*(l.mail?1.12:1)*Ut(1,.42+S*.4),M=l.lob?l.age*9:l.icon===5||l.icon==="s11"||l.icon==="s13"?l.age*8:l.mail?.16*De(t*4+l.phase):l.chick?.2*De(t*22):De(t*7+l.age)*.2,y=l.fake?.24+.12*De(t*31+l.x*5):l.wait>0&&!l.mail?.62+.3*De(t*26):1,b=h(l,l.icon,l.y+(v||l.lob?0:.05*De(l.age*8)),A,{rot:M,ground:!0,ring:g,alpha:y});b.s.renderOrder=3,b.sh.position.y=p+.02,b.ring.position.y=p+.028,b.sh.scale.set(.46+A*.5,.34+A*.3,1),b.ring.material.color.setHex(g),b.ring.visible=!l.lob&&!l.fake,b.ring.scale.setScalar((.4+A*.55)*(1+.09*De(t*9))),b.pool||(b.pool=Hi(b,he.halo,g,.4),b.pool.material.blending=mt,b.pool.renderOrder=1);let N=Ts(0,l.y-p);b.pool.visible=!l.fake,b.pool.material.color.setHex(g),b.pool.position.y=p+.024,b.pool.scale.setScalar(1.1+A+N*.7),b.pool.material.opacity=.5/(1+N*.8),l.flash>0?b.s.material.color.setRGB(3,2.4,2.4):l.fake&&b.s.material.color.setHex(12033023),b.glow||(b.glow=Qo(b,he.fire),b.glow.renderOrder=2,b.glow.material.blending=mt,b.streak=new je(new $r(1,1,7).rotateX(-pn/2),new At({blending:mt,transparent:!0,opacity:.62,depthWrite:!1})),b.add(b.streak)),b.glow.visible=!l.fake,b.glow.material.color.setHex(g),b.glow.material.opacity=l.mail?.4:.72,b.glow.position.y=b.s.position.y,b.glow.scale.setScalar(A*(v?2.1:1.65));let P=Math.hypot(l.vx,l.vz);if(b.streak.visible=!l.fake&&!l.lob&&P>1.2,b.streak.visible){let I=b.streak,C=Ut(l.mail&&l.mail!=="urgent"?.5:1.35,l.age*5,P*.17),w=Math.atan2(l.vx,l.vz),E=.1+A*.17;I.scale.set(E,E,C),I.material.color.setHex(g),I.rotation.y=w,I.position.set(-De(w)*C*.55,l.y,-vn(w)*C*.55)}l.full>1&&(b.bar||(b.bar=new je(new wt(1,.09),new At({color:16769356,depthWrite:!1,transparent:!0})),b.add(b.bar),b.bar.renderOrder=4),b.bar.visible=l.hp<l.full,b.bar.quaternion.copy(Vt.quaternion),b.bar.position.y=l.y+A*.62,b.bar.scale.x=.9*A*Ts(.05,l.hp/l.full))}for(let l of n.rockets){if(l.dog){let S=l.vx*vn(e.a)+l.vz*De(e.a)<0,_=h(l,"run-jesse"+It(t*17)%8+(S?"L":""),l.y+.5,1.25,{ground:!0});_.sh.position.y=Ke(n.room,l.x,l.z,0,l.y+.1)+.02,_.s.renderOrder=3;continue}let x=h(l,"s10",l.y,.5*Ut(1,.5+l.age*3),{rot:l.spin+l.age*11,ground:!0});x.sh.position.y=Ke(n.room,l.x,l.z,0,l.y)+.02,x.s.renderOrder=3,x.streak||(x.streak=new je(new $r(.15,1,8).rotateX(-pn/2),new At({color:16758076,blending:mt,transparent:!0,opacity:.7,depthWrite:!1})),x.add(x.streak));let p=Math.atan2(l.vx,l.vz),g=Ut(1.7,l.age*9),v=Math.hypot(l.vx,l.vz);x.streak.scale.z=g,x.streak.rotation.set(-Math.atan2(l.vy,v),p,0,"YXZ"),x.streak.position.set(-De(p)*g*.5,l.y,-vn(p)*g*.5)}for(let l of n.fx){let x=l.ttl/l.life,p=Ut(1,x*2);if(l.mote)_l.add(l);else if(l.impact)u(l,x,!0);else if(l.star){let g=h(l,"spark",l.y,l.size*(.4+De(pn*x)),{alpha:p,rot:x*.56,color:l.crit?16763986:16774337});g.s.renderOrder=4}else if(l.shock){let g=kt.get(l);if(!g){g=new ut;for(let v=0;v<2;v++){let S=Hi(g,he.ring,v?16760373:16773090,1);S.material.blending=mt}Jt.add(g),kt.set(l,g),g.position.set(l.x,l.y||0,l.z)}for(let[v,S]of g.children.entries())S.position.y=.12+.38*x*(1+v),S.scale.setScalar((1-.8*x**2)*(v?4.65:5.21)*(l.small?l.small/2.1:1)),S.material.opacity=p;f.add(l)}else if(l.chip){let g=kt.get(l);if(!g){let v=new Ct(.155,.19,.12);for(let S=0;S<v.attributes.uv.count;S++){let _=v.attributes.uv;_.setXY(S,_.getX(S)*.29+Qs(l.vx%1)*.67,_.getY(S)*.3+Qs(l.vy%1)*.7)}g=new je(v,new At({map:he["case"+n.level]})),Jt.add(g),kt.set(l,g)}f.add(l),g.position.set(l.x,l.y,l.z),g.scale.setScalar(p),g.rotation.set(x*13,l.vy*6,x*9)}else if(l.sweater){let g=h(l,"sweater",l.y,l.size,{alpha:Ut(1,x*4),rot:.5*De((1-x)*9)});g.glow||(g.glow=Qo(g,he.halo),g.glow.material.blending=mt,g.glow.material.color.setHex(16759098),g.glow.renderOrder=3,g.s.renderOrder=4),g.s.material.color.setRGB(2.5,2.4,3),g.glow.position.y=l.y,g.glow.scale.setScalar(l.size*1.5),g.glow.material.opacity=Ut(.8,x*3)}else if(l.can)h(l,l.icon,l.y,l.size,{alpha:Ut(1,x*5),rot:l.rot,ground:!0});else if(l.splat){let g=kt.get(l);g||(g=new ut,Jt.add(g),kt.set(l,g),g.map=Hi(g,he.can4,vl,1),g.map.rotation.z=l.x*9,g.position.set(l.x,(l.y||0)+.05,l.z)),f.add(l),g.map.scale.setScalar(l.size*(1.05-.55*x**5)),g.map.material.opacity=Ut(.92,x*1.7)}else if(l.sheet)h(l,"sheet",l.y,.36,{alpha:Ut(1,x*3),rot:l.vx*5+l.ttl*9}).s.scale.x*=.74;else if(l.word){let g=h(l,"ring",l.y,l.size,{alpha:p,rot:.12});g.s.material.map=C0(l.word),g.s.scale.y*=.34,g.s.renderOrder=4}else if(l.line){let g=kt.get(l);if(!g){g=new ut,Jt.add(g),kt.set(l,g);let v=new je(new Ct(l.width,l.width,l.len),new At({color:l.color,transparent:!0,depthWrite:!1}));g.add(v),g.position.copy(l.pos),g.lookAt(l.target)}g.children[0].material.opacity=p,g.children[0].scale.x=g.children[0].scale.y=.3+x*.7,f.add(l)}else h(l,l.icon??"fire",l.y,l.size*(.55+.45*x),{color:l.color,alpha:p,rot:l.ttl*9})}_l.end();for(let[l,x]of kt)f.has(l)||(E_(x),kt.delete(l));w_(n),er.render(Jt,Vt),a||Zv(er,n,Vt.aspect),x_(er,y_(n,sE))}var Qs=Math.abs;function uE(n,e,t,i,s,r=!1){let o=r?.135:n.gun?.079:.058,a=r?.061:n.gun?.019:.013,{p:c}=n,f=new H(c.x+De(c.a)*.44+vn(c.a)*.064,c.y+.77+c.pitch*.43,c.z-vn(c.a)*.44+De(c.a)*.064),h=new H(e,t,i);n.fx.push({line:!0,width:a,target:h,pos:f.clone().lerp(h,.5),len:f.distanceTo(h),color:s,ttl:o,life:o})}var de=n=>document.getElementById(n),{min:Wi,max:Lr,sin:L6,cos:z6,round:Nd,floor:Ld,PI:D6}=Math,P0=de("menu"),li=de("hud"),An=de("content"),ia=de("world"),an="home",ot,Kn=!1,Mi=0,Xi=!1,co=null,kd=matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,Rn=kd;li.classList.toggle("touch",Rn);document.addEventListener("pointerdown",n=>{Kn||!n.pointerType||(Rn=kd||n.pointerType!=="mouse",li.classList.toggle("touch",Rn))},!0);var L0=new Map,Ot,sa,qi=!1,lo,df,Tl={},Es=(n,e)=>{if(L0.has(n))return L0.get(n);try{return JSON.parse(localStorage.getItem("ase-"+n))??e}catch{return e}};function Jn(n,e){L0.set(n,e);try{localStorage.setItem("ase-"+n,JSON.stringify(e))}catch{}}var fo=Es("duels",{}),Yi=Es("round",0),Al=Es("order",null),Cr=0,Pr=Es("sensitivity",1);qi=Es("mute",!1);var Ir=Es("music",80),B0=()=>qi?"Sound off":"Music "+Ir+"%",Ne={mode:"story"},ss=Ji[Es("difficulty")]?Es("difficulty"):"full",ci={foes:["gal"],rules:[],difficulty:"full"},P_=null;Ug(Al)||(Al=xn.map((n,e)=>e));var mf=()=>Es("secret",!1)||Yi>=9||Ls.every(n=>fo[n]),uo=()=>lt("Pace: "+Ji[ss].name,"pace");function L_(){de("audio").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9Z"/><path d="'+(qi?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>',de("audio").title=qi?"Unmute":"Mute"}L_();var hf=new Map;function ea(n){return Tl[n]?Promise.resolve(Tl[n]):(hf.has(n)||hf.set(n,dE(n).finally(()=>hf.delete(n))),hf.get(n))}async function dE(n){for(let e=0;e<3;e++){let t=new AbortController,i=setTimeout(()=>t.abort(),7500);try{let s=await fetch("assets/"+n+".mp3",{signal:t.signal,cache:e?"reload":"default"});if(!s.ok)throw new Error("Audio response "+s.status);let r=await Ot.decodeAudioData(await s.arrayBuffer());return Tl[n]=r,r}catch{e<2&&await new Promise(s=>setTimeout(s,350*(e+1)))}finally{clearTimeout(i)}}}function Ud(){if(!Ot||Ot.state==="closed"){try{Ot=new AudioContext}catch{return}let n=Ot.createDynamicsCompressor();n.threshold.value=-6,n.knee.value=6,n.ratio.value=8,n.attack.value=.003,n.release.value=.14,n.connect(Ot.destination),sa=Ot.createGain(),sa.gain.value=.72,sa.connect(n),lo=new bf(Ot,n,ea),ea("standup"),ea("score-menu").then(()=>{an==="home"&&ea("score-crawl")});for(let e of["pew","jesse","upgrade","toast","crash","blam","rack","orbit","royal","riff","kit","crashkit","paddle","hen","perfect","bottle"])ea(e)}Ot.state!=="running"&&Ot.resume().catch(()=>{})}function z_(){qi||(!Ot||Ot.state!=="running"?(Ud(),ra()):!lo.current&&!hf.size&&ra())}function Ve(n,e,t,i="triangle",s=.12){if(!Ot||qi)return;let r=Ot.createOscillator(),o=Ot.createGain(),a=Ot.currentTime;r.type=i,r.frequency.value=n,r.frequency.exponentialRampToValueAtTime(e,a+t),o.gain.value=s,o.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(o).connect(sa),r.start(a),r.stop(a+t+.01)}function mn(n,e,t,i){let s=Ot.sampleRate*t|0,r=Ot.createBuffer(1,s,Ot.sampleRate),o=r.getChannelData(0);for(let u=0;u<s;u++)o[u]=Math.random()*2-1;let a=Ot.createBufferSource(),c=Ot.createBiquadFilter(),f=Ot.createGain(),h=Ot.currentTime;a.buffer=r,c.type="bandpass",c.Q.value=1.1,c.frequency.value=n,c.frequency.exponentialRampToValueAtTime(e,h+t),f.gain.value=i,f.gain.setValueAtTime(i,h+t*.55),f.gain.exponentialRampToValueAtTime(1e-4,h+t),a.connect(c).connect(f).connect(sa),a.start()}function Si(n,e=.65,t=1,i=!1){if(!Ot||qi)return;if(n==="flush"){mn(2600,240,1.25,.5),Ve(260,70,.9,"sine",.16);return}if(n==="boom"){mn(1500*t,70,.95,e),Ve(120*t,24,.8,"sine",e*.75),Ve(64*t,30,.42,"square",e*.13),setTimeout(()=>mn(420,110,1.1,e*.3),120);return}if(n==="roar"){mn(520,250,2.3,e*.3);for(let o=0;o<16;o++)setTimeout(()=>mn(2600+Math.random()*2600,900,.05,e*.35),Math.random()*2100);return}if(n==="knock"){Ve(150*t,48,.16,"sine",e*.6),Ve(310*t,90,.07,"square",e*.12),mn(900*t,240,.09,e*.3);return}if(n==="clang"){for(let o of[523,1187,1741,2613])Ve(o*t,o*t*.985,.55,"triangle",e*.13);mn(3200,900,.12,e*.4);return}if(n==="skid"){mn(1900*t,900*t,.5,e*.34),Ve(1240*t,760*t,.42,"sawtooth",e*.035);return}if(n==="whoosh"){mn(260*t,2300*t,.36,e*.5);return}if(n==="puff"){mn(1700,380,.24,e*.4);return}if(n==="pat"){mn(760,320,.08,e*.6),Ve(170,80,.06,"sine",e*.35);return}if(n==="steam"){mn(5200,2600,.7,e*.42);return}if(n==="sizzle"){mn(6800*t,4700*t,1.5,e*.17);for(let o=0;o<12;o++)setTimeout(()=>mn(5200+Math.random()*2600,3400,.04,e*.24),Math.random()*1300);return}if(n==="snapshot"){Ve(3900,1500,.03,"square",e*.12),mn(7600,3600,.16,e*.34);return}if(n==="zap"){for(let o=0;o<9;o++)setTimeout(()=>{let a=(180+Math.random()*1900)*t;Ve(a,a*(.4+Math.random()*1.4),.05,"sawtooth",e*.12),mn(3e3+Math.random()*4e3,900,.05,e*.34)},o*42);return}if(n==="step"){Ve(104*t,46,.085,"sine",e*.42),mn(700*t,240,.055,e*.24);return}if(n==="creak"){Ve(210*t,345*t,.3,"sawtooth",e*.09),Ve(318*t,262*t,.34,"triangle",e*.12);return}if(n==="boing"){Ve(140,520,.12,"triangle",e*.6),setTimeout(()=>{for(let o=0;o<5;o++)setTimeout(()=>Ve(430-o*36,300-o*30,.1,"triangle",e*.34/(1+o*.4)),o*74)},90);return}if(n==="neon"){Ve(118*t,121*t,.19,"sawtooth",e*.14),Ve(1900,2300,.05,"square",e*.05);return}if(n==="printer"){for(let o=0;o<11;o++)setTimeout(()=>{Ve(620+90*(o%3),700,.035,"square",e*.09),mn(2600,1700,.035,e*.24)},o*58);return}if(n==="boot"){Ve(620*t,625*t,.055,"square",e*.16);return}if(n==="gulp"){Ve(250*t,118*t,.11,"sine",e*.7);return}if(n==="crush"){mn(3400,700,.17,e*.7);for(let o=0;o<4;o++)setTimeout(()=>Ve(900+Math.random()*900,380,.045,"triangle",e*.3),o*34);return}if(n==="sniff"){mn(1500,3300,.17,e*.3),setTimeout(()=>mn(1500,3900,.24,e*.36),215);return}if(n==="fizz"){Ve(1700*t,420,.045,"square",e*.2),mn(7200*t,3100,.46,e*.42);return}if(n==="cans"){for(let o=0;o<7;o++)setTimeout(()=>{let a=1e3+Math.random()*1500;Ve(a,a*.62,.07,"triangle",e*.3),Ve(a*2.4,a*2,.03,"sine",e*.16)},o*52+Math.random()*34);return}if(n==="snap"){Ve(900,90,.06,"square",e*.3),Ve(230,58,.5,"triangle",e*.4),setTimeout(()=>Ve(120,330,.24,"triangle",e*.22),90);return}if(n==="engine"){Ve(62*t,128*t,.95,"sawtooth",.13),Ve(41*t,86*t,1,"square",.07),mn(300,900,.8,.1);return}if(n==="hum"){Ve(180,840,.95,"sine",.12),Ve(271,1270,.95,"sine",.06);return}if(n==="bell"){for(let[o,a]of[2093,2637,2093,2637].entries())setTimeout(()=>Ve(a,a*.995,.42,"sine",.11),o*85);return}if(n==="hop"){Ve(106,410,.2,"triangle",.27),Ve(69,42,.1,"sine",.28);return}if(n==="land"){Ve(118,34,.19,"sine",e),Ve(309,46,.086,"triangle",e*.53);return}if(n==="launch"){Ve(99,780,.47,"triangle",.29),Ve(295,1260,.37,"sine",.126);return}if(n==="call"){Ve(720,1230,.22,"sine",.19),Ve(1080,1845,.29,"sine",.13);return}if(n==="clink"){Ve(1950*t,635*t,.073,"sine",e*.57),Ve(611*t,96,.052,"triangle",e*.44);return}if(n==="scan"){Ve(1250,1350,.104,"square",e*.25),Ve(2540,2090,.15,"sine",e*.34);return}if(n==="ping"&&(Ve(984*t,618*t,.077,"sine",e*.37),Ve(1230*t,985*t,.035,"triangle",e*.24),n="paddle"),n==="chirp"&&(n="hen"),n==="whiff"){Ve(1500*t,340*t,.13,"sine",e*.5),Ve(240*t,520*t,.1,"triangle",e*.3);return}if(n==="parry"&&(Ve(85,41,.33,"sine",.42),n="perfect",e=.87),n==="warn")return Ve(338*t,190*t,.34,"triangle",.21);if(n==="dash"){Ve(130,990,.18,"sine",.22),Ve(190,53,.16,"triangle",.28);return}if(n==="pew"&&e>=.3&&(Ve(176,39,.137,"sine",.33),Ve(720,110,.06,"triangle",.17)),n==="toast"&&e===.7&&t<1.2&&(Ve(115,31,.255,"sine",.46),Ve(268,52,.124,"triangle",.29)),n==="hurt")return Ve(115,42,.27,"sawtooth",.18);if(n.startsWith("voice-"))return pE(n.slice(6),e);if(!Tl[n])return;let s=Ot.createBufferSource(),r=Ot.createGain();return s.buffer=Tl[n],s.loop=i,s.playbackRate.value=t,r.gain.value=e,s.connect(r).connect(sa),s.start(),s}var I0=null;function pE(n,e){let[t,i]=hp[n],s=Tl["amir-voice"];try{I0?.stop()}catch{}if(I0=null,!s){ea("amir-voice");return}let r=Ot.createBufferSource(),o=Ot.createGain();r.buffer=s,o.gain.value=e*1.15,r.connect(o).connect(sa),r.start(0,t,i+.08),I0=r,lo?.duck?.(i)}function z0(){lo?.stop()}var D0=()=>ot.director?ot.director.wave>4:ot.foes.some(n=>n.enraged),D_=0;function ra(){if(!Ot||qi||!Ir||document.hidden){z0();return}let n=ag(an);Kn?lo.play(ot.data.id,D0(),.0065*Ir,df):an==="intro"||an==="briefing"?lo.play(xn[Mi].id,!1,.0039*Ir,df):n==="crawl"?lo.play(n,!1,.0065*Ir,n,{since:Ot.currentTime-(performance.now()-D_)/1e3,backup:!1}):n?lo.play(n,!1,.0036*Ir,n,{backup:!1}):z0()}function N_(){Ud(),qi=!qi,Jn("mute",qi),L_(),qi||Ve(350,770,.16),ra();let n=An.querySelector("[data-cmd=music]");n&&Kt(n,B0())}de("audio").onclick=N_;de("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};document.fullscreenEnabled||(de("full").hidden=!0);for(let n=0;n<38;n++){let e=document.createElement("i");e.style.cssText="left:"+(17+Math.random()*83)+"%;animation-duration:"+(3+Math.random()*6)+"s;animation-delay:-"+Math.random()*9+"s",de("sparks").append(e)}function $n(n,e,t,i){U0?.(),U0=null,an=n,Kn=!1,co=null,Bd(),document.pointerLockElement&&document.exitPointerLock(),P0.hidden=!1,li.hidden=!0,P0.className=n,An.innerHTML=e,de("foot").textContent=t||"ASE WARS  /  TEL AVIV",de("stamp").textContent=i||"",An.getAnimations().forEach(s=>{s.cancel(),s.play()}),ra(),(n==="intro"||n==="briefing")&&AE()}var mE=n=>String(n+1).padStart(2,"0"),zr=n=>n.toFixed(1)+"s",k_=n=>'<a class="link" download="ASE-'+n+'.gif" href="clips/'+n+'.gif">Save GIF</a>',El=()=>Ls.filter(n=>fo[n]).length;function G0(){a0(),As.catchUp();let n=Yi>0&&Yi<10;Ne={mode:"story"},$n("home",'<section class="hero"><h1>ASE<b>WARS</b></h1><div class="ribbon">EPISODES I \u2013 IX</div><p>Nine coworkers went to the dark side.<br>HR is not coming.</p>'+ln(n?"Continue \u2022 "+Ul(Yi):Yi===10?"Play again":"Start campaign",n?"continue":"start")+ln("Game modes","modes","btn levels")+'<div class="actions">'+(n?lt("Restart","start"):"")+lt("Episodes","choose")+lt("Daily","mode-daily")+lt("Office Cam","reels")+(As.on?lt("High scores","scores"):"")+"</div></section>","ASE WARS   /   TEL AVIV",El()?El()+" / 9   DEFEATED":"SIX MODES   //   TEN BOSSES")}function U_(){let n=an==="pause",e='<div class="ends">'+(n?"":uo())+(n?lt("\u2039 Resume","resume"):lt("\u2039 Menu"))+"</div>";$n("choose",'<section class="pick"><div class="hline"><h2>Pick an <span>episode</span></h2>'+e+'</div><div class="rivals">'+xn.map((t,i)=>{let s=fo[t.id],r=i===9&&!mf();return'<button class="rival tile'+(i===9?" secret":"")+(r?" locked":"")+'" data-cmd="duel-'+i+'"'+(r?" disabled":"")+' aria-label="Episode '+Ul(i)+" \xB7 "+(r?"Locked":ii(t.id)+" \xB7 "+t.room)+(s?" \xB7 Best "+zr(s):"")+'" style="--color:'+t.color+";--arena:url(assets/level-"+t.id+'.webp)"><small>'+Ul(i)+"</small>"+(s?"<strong>\u2713 "+zr(s)+"</strong>":"")+zs(t.id)+"<div><h3>"+(r?"???":ii(t.id))+"</h3><p>"+(r?"Finish the campaign":t.room)+"</p></div></button>"}).join("")+"</div></section>",Rn?"Campaign progress stays saved":"1 \u2013 9, 0  /  Pick an episode   \u2022   Campaign progress stays saved",El()+" of 9 beaten")}function H0(){return'<div class="film"><canvas width="960" height="416" id="reel"></canvas><i id="progress"></i><p id="caption"></p></div>'}function V0(n){co={h:n,hit:n==="elad"?3.2:2.58,time:0,ctx:de("reel").getContext("2d"),frame:-1},O_(0)}function O_(n){let e=co,t=e.time+=n;if(e.pet&&(e.pet=Lr(0,e.pet-n)),t>e.hit+3.13&&(e.time=t=0,e.impact=!1),Ld(t*16)!==e.frame){if(e.frame=Ld(t*16),t>=e.hit&&!e.impact&&(e.impact=!0,e.h!=="daniel"&&Si(e.h==="jesse"?"jesse":e.h==="gal"?"royal":e.h==="michael"?"blam":"rack",.43,1.13)),e.impact&&!e.effect&&(e.effect=!0,e.h==="sean"&&Si("hen",.45,1.17),e.h==="tal"&&Si("bottle",.88,1),e.h==="yaron"&&Si("ping",.48,1),e.h==="yehuda"&&Si("scan",.29)),e.impact||(e.effect=!1),e.h==="daniel"){let s=[.5,1.5,2.25,2.58,2.98,3.38,3.58,3.78,4.38,4.58,4.78].findLastIndex(r=>t>=r);s>=0&&s!==e.note&&Si(s<3?"riff":s===7||s===10?"crashkit":"kit",.65,[1,.86,1.12,1,.9,1.1,1.2,1,.97,1.13,1][s]),e.note=s}e.h==="gal"&&t<e.hit+.57&&(e.rang=!1),e.h==="gal"&&t>=e.hit+.57&&!e.rang&&(e.rang=!0,Si("call")),M_(e.ctx,e.h,t,e.pet),de("caption").textContent="\u201C"+ha[e.h][e.impact?2:1]+"\u201D",de("progress").style.transform="scaleX("+t/(e.hit+3.13)+")"}}function N0(n){let e=Fr[(n+Fr.length)%Fr.length];$n("gallery",'<section class="cinema"><div class="hline"><h2>'+e+" <span>/ Office Cam</span></h2>"+lt("\u2039 Menu")+"</div>"+H0()+'<div class="row">'+lt("\u2039 Prev","prev")+k_(e)+(e==="jesse"?ln("Pet Jesse","pet"):ln("Fight "+e,"duel-"+Ls.indexOf(e)))+lt("Next \u203A","next")+"</div></section>","OFFICE CAM   /   "+ha[e][4],mE(Fr.indexOf(e))+" / 10"),V0(e)}function W0(){return'<div class="keys">'+(Rn?"<b>Drag Fire</b> to aim and shoot &nbsp; <b>Stick</b> move &nbsp; <b>Jump</b> vault &nbsp; <b>Swap</b> 3 guns":"<b>Mouse</b> aim &nbsp; <b>Click / F</b> fire &nbsp; <b>1 2 3</b> guns &nbsp; <b>Space</b> jump &nbsp; <b>WASD</b> move &nbsp; <b>Shift</b> dash &nbsp; <b>Q</b> shield")+'</div><p class="fine tones"><span style="--c:#ff3048">Red path hits you</span><span style="--c:#3dffb0">Green path misses</span>'+[["#35fffa","Shoot it back"],["#c168ff","Shoot it down"],["#ffc629","Jump over it"]].map(([n,e])=>'<span style="--c:'+n+'">'+e+"</span>").join("")+"</p>"}var X0=n=>"Episode "+Ul(n),pf=()=>Xi?Mi:Cr,F_=()=>{Jn("campaign",{}),mf()&&Jn("secret",!0),Al=kg(Math.random()*1e9>>>0),Yi=0,Jn("order",Al),Jn("round",0),wE()},uf=n=>{Cr=n,wl(Al[n])};function wl(n,e=!1){E0([xn[n].id]),Mi=n,Xi=e,Ne={mode:"story"},df={};let t=xn[Mi];$n("intro",'<section class="brief"><div class="reelwrap">'+(n===9?Gf(["amir"]):H0())+'</div><div class="info">'+wo(X0(pf())+"  \u2022  "+t.room)+"<h2>"+ii(t.id)+"</h2><h3>"+t.title+'</h3><p class="tip">'+t.tip+'</p><div class="row">'+ln("Fight "+ii(t.id),"go")+uo()+lt("Back",Xi?"choose":"home")+'</div></div><div class="instructions">'+W0()+"</div></section>","Jump over shots. Land an airborne hit for 50% more damage.",fo[t.id]?"Best   "+zr(fo[t.id]):""),n<9&&V0(t.id)}var As=new Ff({read:Es,store:Jn}),zd=0;function k0(n,e,t){if(!As.on||!(e>0))return;let i=++zd,s=document.createElement("div");s.className="post",An.querySelector(".row").before(s);let r=()=>i===zd&&s.isConnected,o=async()=>{s.textContent="Filing your score\u2026";try{let a=await As.post(n,e,t);if(!r()||!a)return;s.innerHTML=(a.rank?"<b>#"+a.rank+"</b> on the shared board"+(a.best>e?" with your best, "+Un(a.best):""):"Not in the top 25 yet")+lt("See the board","scores-"+n.split("-")[0]),a.rank===1&&a.best===Math.floor(e)&&Si("royal",.8,1.2)}catch{r()&&(s.textContent="The board is out of office. Your score is saved and will be sent later.")}};if(As.name.length>1)return o();s.innerHTML=cp(),s.firstChild.onsubmit=a=>{a.preventDefault(),As.name=s.querySelector("input").value,As.name.length>1?o():s.querySelector("input").focus()}}async function R_(n="campaign"){Bf[n]||(n="campaign");let e=++zd,t=n==="daily"?"daily-"+kf().number:n,i=(o,a)=>{$n("scores",r1({tab:n,list:o,note:a,name:As.name}),"Your best run in each mode","")};i(null,"Asking the database nicely\u2026");let s=null,r="Nobody yet. This could be you.";try{s=await As.top(t)}catch{r="The board is out of office. Try again in a minute."}e===zd&&an==="scores"&&i(s,r)}var B_=()=>Ji[ss].name,Dn=n=>Es(n,{});function q0(){let n=kf(),e=Dn("daily"),t=Dn("overtime"),i=Dn("inbox"),s=Object.keys(Dn("pairs")).length;$n("modes",e1({campaign:El()?El()+" / 9":"",overtime:t.n?"Shift "+t.n:"",pairs:s?s+" / "+Or.length:"",inbox:i.n?"Wave "+i.n:"",daily:e.key===n.key?"\u2713 "+Un(e.score):"#"+n.number},uo()),Rn?"":"1 \u2013 6  /  Pick a mode","")}function Y0(n){if(n==="campaign")return Yi>0&&Yi<10?uf(Yi):F_();if(n==="pairs")return $n("pairs",t1(Dn("pairs"),uo()),"Hit one and the other keeps talking","");if(n==="custom")return Cd();if(n==="daily")return G_();Ne={mode:n,seed:Math.random()*1e9>>>0,n:1,owned:[],score:0,carry:null},n==="inbox"?xE():gE()}function gf(n,e,t){Mi=n.level??Ki(n.foes[0]),df={},$n("briefing",n1({guide:W0(),...n}),e,t)}function gE(){let n=Dn("overtime"),e=Nf(Ne.seed,1);gf({art:0,level:Ki(e.foes[0]),over:"Overtime  \u2022  Endless",name:"One more <span>shift</span>",sub:"It\u2019s 17:59",tip:"Your health carries over. Win a shift, pick a perk. Every fourth shift is double-booked, and every tenth goes to A.M.I.R.",buttons:ln("Clock in","go")+uo()+lt("Back","modes")},"First up: "+nr(e.foes),n.n?"Best   Shift "+n.n+"   /   "+Un(n.score):"")}function xE(){let n=Dn("inbox");gf({art:2,level:8,over:"Inbox Zero  \u2022  Survival",name:"99+ <span>unread</span>",sub:"All of it marked urgent",tip:"Shoot the mail before it reaches you. Leave the green phishing mail alone and let it drift past. A perk every third wave.",buttons:ln("Open inbox","go")+uo()+lt("Back","modes")},"The PDF-614 clears a crowd. Aim it at your feet to jump higher.",n.n?"Best   Wave "+n.n+"   /   "+Un(n.score):"")}function yE(n){let e=Or[n];Ne={mode:"pairs",foes:e.foes,rules:[],pair:n},gf({foes:e.foes,over:"Double-booked  \u2022  "+(n+1)+" of "+Or.length,name:e.name,sub:nr(e.foes),tip:e.line+" They take turns attacking. Knock one out and the other gets angry.",buttons:ln("Fight","go")+uo()+lt("Back","mode-pairs")},"Your shots go to whoever you\u2019re aiming at",Dn("pairs")[n]?"Best   "+Un(Dn("pairs")[n]):"")}function G_(){let n=kf(),e=Dn("daily"),t=e.key===n.key,i=Dn("attendance");Ne={mode:"daily",foes:n.foes,rules:n.rules,day:n,difficulty:"full"},gf({foes:n.foes,over:"Daily stand-up  \u2022  #"+n.number,name:nr(n.foes),rules:n.rules,tip:t?"You already attended. Your best today is "+Un(e.score)+". Try to look better.":"Everyone on the team gets this exact fight until midnight. Best score counts.",buttons:ln(t?"Try again":"Attend","go")+(t?lt("Share","share"):"")+lt("Back","modes")},"Same fight, same rules, full-time pace for everyone",i.n>1?i.n+" days in a row":"")}function Cd(n){let e=(ci.foes.length?nr(ci.foes):"Nobody invited yet")+(ci.rules.length?"  \u2022  "+ci.rules.length+(ci.rules.length>1?" conditions":" condition"):"  \u2022  No conditions"),t=i1(ci,mf()||ci.foes.includes("amir"),e);if(!n)return $n("custom",t,"Copy the link and send it to someone who deserves it","");let i=document.activeElement?.dataset?.cmd;An.innerHTML=t,An.querySelector('[data-cmd="'+i+'"]')?.focus()}function vE(){let n=P_;Ne={mode:"invite",foes:n.foes,rules:n.rules,difficulty:n.difficulty,beat:n.beat},gf({foes:n.foes,over:"You\u2019re invited  \u2022  Attendance required",name:nr(n.foes),rules:n.rules,tip:n.beat?"Whoever sent this scored "+Un(n.beat)+". Your calendar shows you\u2019re free.":"A colleague set this up especially for you. Your calendar shows you\u2019re free.",buttons:ln("Accept","go")+lt("Decline")},Ji[n.difficulty].name+" pace",n.beat?"Score to beat   "+Un(n.beat):"")}function C_(n,e,t){let i=n.indexOf(e);i>=0?n.splice(i,1):(n.push(e),n.length>t&&n.shift())}async function I_(n,e){try{kd&&navigator.share?await navigator.share({text:n}):(await navigator.clipboard.writeText(n),Kt(e,"Copied!"))}catch(t){if(t?.name==="AbortError")return;let i=document.createElement("textarea");i.className="copy",i.readOnly=!0,i.value=n,e.after(i),i.focus(),i.select()}}function H_(n,e,t){let i=Ne.mode==="inbox",s=i?ot.director.wave:Ne.n;$n("perks",s1(Bg(Ne.seed,s,Ne.owned,i),{over:n,name:e,next:t,owned:Ne.owned}),Rn?"":"1 \u2013 3  /  Pick one","")}function _E(n){if(!(an!=="perks"||!ti[n])){if(Ne.owned.push(n),Si("upgrade",.6,1.2),Ne.mode==="inbox"){let e=ot,t=e.tune;return ti[n].set(t),e.maxHP=t.maxHP,e.cap=t.cap,e.ammo=e.cap,e.hp=Wi(e.maxHP,e.hp+(ti[n].heal||0)),n==="bubbly"&&(e.charge=10),n==="fetch"&&(e.fetchIn=1),ta(!0)}Ne.carry.hp+=ti[n].heal||0,Ne.n++,ta()}}var bE=()=>Ne.mode==="daily"?Xg(Ne.day,Ne.last?.g||Dn("daily"),Ne.last?.total||Dn("daily").score):ip({foes:Ne.foes,rules:Ne.rules||[],difficulty:Ne.difficulty||ss},Ne.last?.total);function SE(n){let e=ot,{parts:t,total:i}=Uf(e),s=Ne.mode;if(Si(n?"upgrade":"crash",.75),s==="overtime"&&n){Ne.score+=i;let a=Nf(Ne.seed,Ne.n+1);return Ne.carry={hp:Wi(e.maxHP,e.hp+14),charge:e.charge},H_("Shift "+Ne.n+" done  \u2022  +"+Un(i),"Pick a <span>perk</span>","<b>Next, shift "+a.n+":</b> "+nr(a.foes)+" "+a.rules.map(op).join(""))}if(s==="overtime"||s==="inbox"){let a=s==="inbox"?e.director.wave:Ne.n,c=Ne.score+(s==="inbox"?Nd(e.points):i),f=Dn(s),h=f.score&&c>f.score;f.score>=c||Jn(s,{n:a,score:c}),Ne.last={g:e,total:c};let u=s==="inbox"?[["Reached wave",a],["Mail handled",e.director.read],["Best streak",e.bestStreak],["Perks",Ne.owned.length]]:[["Reached shift",a],["Shifts finished",a-1],["Perks",Ne.owned.length],["Near misses",e.grazes]];return $n("loss over",lp({art:s==="inbox"?2:0,over:s==="inbox"?"Inbox Zero":"Overtime",title:s==="inbox"?"Marked as <span>unread</span>":"Clocked <span>out</span>",quip:s==="inbox"?"You were removed from the thread. The thread continues.":xn[Ki(e.boss.type)].loss,parts:u,total:c,record:h,scale:Wi(5,Ld(a/(s==="inbox"?3:2))),buttons:ln("Go again","mode-"+s)+lt("Modes","modes")+lt("Menu")}),"",f.n?"Best   "+(s==="inbox"?"Wave ":"Shift ")+Lr(f.n,a):""),k0(s,c,(s==="inbox"?"Wave ":"Shift ")+a+" \u2022 "+B_())}Ne.last={g:e,total:i};let r=!1;if(s==="pairs"){let a=Dn("pairs"),c=a[Ne.pair]||0;r=c>0&&i>c,n&&i>c&&Jn("pairs",{...a,[Ne.pair]:i})}if(s==="daily"){let{day:a}=Ne,c=Dn("daily");r=c.key===a.key&&i>c.score,(c.key!==a.key||r)&&Jn("daily",{key:a.key,score:i,result:e.result,endTime:e.endTime,hp:e.hp});let f=Dn("attendance");n&&f.last!==a.number&&Jn("attendance",{last:a.number,n:f.last===a.number-1?f.n+1:1})}let o=s==="pairs"&&n&&Ne.pair<Or.length-1?ln("Next match","pair-"+(Ne.pair+1))+lt("Rematch","retry"):ln(n?"Rematch":"Retry","retry");$n((n?"victory":"loss")+" over",lp({foes:Ne.foes,over:s==="daily"?"Daily stand-up  \u2022  #"+Ne.day.number:s==="pairs"?"Double-booked":"Custom invite",title:n?"Meeting <span>adjourned</span>":"Motion <span>denied</span>",quip:n?xn[Ki(e.boss.type)].ko:xn[Ki(e.boss.type)].loss,parts:t,total:i,record:r,beat:Ne.beat,buttons:o+lt(s==="daily"?"Share result":"Challenge a colleague","share")+lt(s==="pairs"?"Matches":"Modes",s==="pairs"?"mode-pairs":"modes")+lt("Menu")}),n?"KO in "+zr(e.endTime)+"   \u2022   "+e.grazes+" near misses":"Move sideways to dodge",sp[Wi(5,Ld(e.promotions?5:e.style))]),s==="daily"&&k0("daily-"+Ne.day.number,i,n?"KO in "+zr(e.endTime):"Did not survive")}function V_(n){if(Ne.mode!=="story")return SE(n);let e=ot.data,t=e.id,i=ot.endTime,s=fo[t];if(n){if((!s||s>i)&&(fo[t]=i,Jn("duels",fo)),!Xi){Yi=Cr+1,Jn("round",Yi);let a=Dn("campaign");a[Cr]=Lr(a[Cr]||0,Uf(ot).total),Jn("campaign",a)}(Mi===8||Yi>=9)&&Jn("secret",!0)}Si(n?"upgrade":"crash",.75);let r=Xi?Mi<8?Mi+1:-1:Cr<8?Al[Cr+1]:-1,o=r>=0?ln("Next \u2022 "+ii(xn[r].id),"nextboss"):Mi===9?ln("Game modes","modes"):Xi?ln("Episodes","choose"):ln("Jesse\u2019s review","review");if($n(n?"victory":"loss",'<section class="result"><div class="spot">'+zs(t,n?"-ko":"")+"</div><div>"+wo(X0(pf())+"   \u2022   "+e.room)+"<h2>"+ii(t)+(n?" <span>KO!</span>":" wins")+'</h2><p class="quip">'+(n?e.ko:e.loss)+'</p><p class="fine">'+(n?(s&&s>i?"Personal best   /   ":"")+zr(i)+"   \u2022   "+ot.hp+" HP left   \u2022   "+ot.parries+" counters   \u2022   "+ot.grazes+" near misses   \u2022   "+Un(Uf(ot).total)+" points":e.tip)+'</p><div class="row">'+(n?o:ln("Retry","retry"))+lt(n?"Rematch":"See intro",n?"retry":"intro")+(n?"":uo())+(n&&Xi&&Mi===8?"":lt("Episodes","choose"))+lt("Menu")+"</div></div></section>",n?!Xi&&Cr===9?"Campaign complete. The next one is in a different order":"Rival defeated":"Move sideways to dodge",El()+" / 9   DEFEATED"),n&&!Xi){let a=Object.values(Dn("campaign"));k0("campaign",a.reduce((c,f)=>c+f,0),a.length+(a.length>1?" bosses":" boss")+" \u2022 "+B_())}}function ME(){$n("review",'<section class="cinema"><div class="hline"><h2>9 bosses <span>down!</span></h2>'+ln("Episode X",Xi?"duel-9":"nextboss")+"</div>"+H0()+'<div class="row">'+lt("Main menu")+lt("Pet Jesse","pet")+lt("Game modes","modes")+k_("jesse")+"</div></section>","Unlocked   /   Episode X: something in the server room woke up",Xi?"":"One to go"),V0("jesse"),Si("jesse",.83)}var U0=null;function wE(){D_=performance.now(),$n("crawl",o1,"",""),U0=bv(An.querySelector("canvas"),{cue:Si,still:matchMedia("(prefers-reduced-motion:reduce)").matches,done(){an==="crawl"&&uf(0)}})}function xf(){if(!Kn||ot.result)return;let n=ot,e=Ne.mode==="overtime"||Ne.mode==="inbox",t=Ne.mode==="story",i=n.director?"the inbox":nr(n.living.map(s=>s.type));$n("pause",'<div class="paused">'+wo("On hold  /  "+n.data.room)+"<h2>Beat <span>"+i+'</span></h2><p class="tip">'+(n.director?"Green mail on a hook is phishing. Let it go past. Everything else, shoot.":n.boss.data.tip)+"</p>"+W0()+'<div class="row">'+ln("Resume","resume")+lt("Sensitivity "+Nd(Pr*100)+"%","sensitivity")+lt(B0(),"music")+(e?lt("Clock out","quit"):lt("Retry","retry"))+(t?lt("Episodes","choose"):"")+lt("Menu")+"</div></div>","Blue pads launch you. Gold pickups double damage for 6 seconds.")}function W_(n=!1){let e={play:Si,finish:V_},t=Ne.mode;if(t==="story")return new ko(Mi,e,{tune:Og(pf(),ss,xn[Mi].id),round:pf(),entrance:!n});if(t==="inbox")return new ko(Ki("yariv"),e,{foes:["yariv"],mode:t,seed:Ne.seed,tune:Ur({difficulty:ss})});if(t==="overtime"){let i=Ne.shift=Nf(Ne.seed,Ne.n);return new ko(Ki(i.foes[0]),e,{foes:i.foes,mode:t,tune:Fg(i,Ne.owned,ss),carry:Ne.carry||{}})}return new ko(Ki(Ne.foes[0]),e,{foes:Ne.foes,mode:t,tune:Gg(Ne.foes,Ne.difficulty||ss,Ne.rules)})}var TE=()=>{let n=Ne.mode,e=n==="overtime"?Ne.shift.rules:Ne.rules||[];return[n==="story"?X0(pf()):n==="overtime"?"Overtime  /  Shift "+Ne.n:n==="inbox"?"Inbox Zero":n==="daily"?"Daily  #"+Ne.day.number:n==="pairs"?"Double-booked":"Custom invite",e]};function ta(n=!1,e=!1){if(Id=!0,!n)try{an!=="intro"&&an!=="briefing"&&(df={}),ot=W_(e),Mi=ot.level,Rn&&(an==="intro"||an==="briefing")&&!ot.director&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(ot.introTime=.86),Ne.mode==="overtime"&&ot.pop("SHIFT "+Ne.n+"   /   "+nr(ot.foes.map(s=>s.type)).toUpperCase(),1.6),R0(ot),Ed(ot)}catch(s){console.error(s),$n("error",'<div><h2>Renderer offline</h2><p class="tip">Enable WebGL 2 in your browser and reload the page.</p>'+ln("Menu","home")+"</div>");return}if(Ot&&ot.foes.some(s=>s.type==="amir")&&ea("amir-voice"),Bd(),Rn||X_(),co=null,P0.hidden=!0,li.hidden=!1,an="game",Kn=!0,!n){let s=ot.data,r=s.id==="yariv"?'<span class="duo">'+zs("yariv")+zs("jesse")+"</span>":zs(s.id);de("reveal").innerHTML=r+"<div><b>"+ii(s.id)+' &nbsp; / &nbsp; PHASE 2</b><h3 id="joke">'+s.enrage+'</h3><p id="punchline">'+(s.phaseTip||s.line)+"</p></div>",de("others").innerHTML=ot.foes.length>1?ot.foes.map(o=>'<div style="--color:'+o.data.color+'"><span>'+ii(o.type)+"</span><i></i></div>").join(""):""}let[t,i]=TE();de("stage").innerHTML=t+"<span>"+ot.data.room+"</span>",de("rules").innerHTML=i.map(op).join("")+(Ne.owned||[]).map(s=>'<span class="chip own" title="'+ti[s].name+'">'+Mo(ti[s].icon)+"</span>").join(""),li.classList.toggle("mail",!!ot.director),li.classList.toggle("crowd",ot.foes.length>1),n||(de("lastHP").style.transition="none",is(de("lastHP"),1),O0=!1),ra(),Z_(),F0=performance.now()}var O0=!1,Id=!1;function AE(){Id||setTimeout(()=>{if(!(Id||Kn||!["intro","briefing"].includes(an))){Id=!0;try{let n=W_();R0(n),Ed(n)}catch{}}},420)}function Pd(n){if(!n)return;Ud(),Ve(275,640,.092,"square",.037);let[e,t]=n.split("-");switch(e){case"start":F_();break;case"skip":uf(0);break;case"modes":q0();break;case"scores":R_(t);break;case"rename":{let i=document.createElement("div");i.className="post",i.innerHTML=cp(As.name,"New name, from your next score"),i.querySelector(".btn").textContent="Save",An.querySelector(".post")?.remove(),An.querySelector(".row").before(i),i.querySelector("input").select(),i.firstChild.onsubmit=s=>{s.preventDefault();let r=i.querySelector("input").value;Nl(r).length>1&&(As.name=r,R_(An.querySelector(".tabs .on").dataset.cmd.slice(7)))};break}case"mode":Y0(t);break;case"pair":yE(+t);break;case"perk":_E(t);break;case"face":C_(ci.foes,t,3),Cd(!0);break;case"rule":C_(ci.rules,t,12),Cd(!0);break;case"tempo":ci.difficulty=t,Cd(!0);break;case"play":if(!ci.foes.length)break;Ne={mode:"invite",foes:ci.foes.slice(),rules:ci.rules.slice(),difficulty:ci.difficulty},ta();break;case"copyinvite":ci.foes.length&&I_(ip(ci),An.querySelector("[data-cmd=copyinvite]"));break;case"share":I_(bE(),An.querySelector("[data-cmd=share]"));break;case"quit":ot.result="lose",ot.endTime=ot.time,V_(!1);break;case"pace":{let i=Object.keys(Ji);ss=i[(i.indexOf(ss)+1)%i.length],Jn("difficulty",ss),Kt(An.querySelector("[data-cmd=pace]"),"Pace: "+Ji[ss].name),de("foot").textContent=Ji[ss].blurb;break}case"continue":uf(Yi);break;case"choose":U_();break;case"reels":N0(0);break;case"next":case"prev":N0(Fr.indexOf(co.h)+(e==="next"?1:-1));break;case"pet":co&&(co.pet=1),Si("jesse",.9),de("foot").textContent="JESSE APPROVES   /   +1 GOOD HUMAN";break;case"duel":(+t<9||mf())&&wl(+t,!0);break;case"nextboss":Xi?wl(Mi+1,!0):uf(Wi(9,Cr+1));break;case"intro":wl(Mi,Xi);break;case"review":ME();break;case"go":ta();break;case"retry":ta(!1,!0);break;case"resume":ta(!0);break;case"music":{if(qi)N_();else{let i=[0,25,50,80,100];Ir=i[(i.indexOf(Ir)+1)%i.length],Jn("music",Ir),Kt(An.querySelector("[data-cmd=music]"),B0())}break}case"sensitivity":{let i=[.35,.5,.7,1,1.35,1.7];Pr=i[(i.indexOf(Pr)+1)%i.length],Jn("sensitivity",Pr),Kt(An.querySelector("[data-cmd=sensitivity]"),"Sensitivity "+Nd(Pr*100)+"%");break}default:G0()}}An.addEventListener("click",n=>Pd(n.target.closest("[data-cmd]")?.dataset.cmd));var Vi={},En={x:0,y:0,mx:0,my:0,turn:0,fire:!1,doDash:!1},Rl=new Sf,na=!1,Rd=!1;function X_(){if(!ia.requestPointerLock||document.pointerLockElement||na)return;na=!0;let n=e=>{if(Kn&&!Rn&&e?.name==="NotSupportedError")try{ia.requestPointerLock()?.catch(()=>{na=!1});return}catch{}na=!1};try{ia.requestPointerLock({unadjustedMovement:!0})?.catch(n)}catch(e){n(e)}}function Z0(){Rl.flush(En,Pr),ot.trigger(En)}var yf=!1,ho=null,oa=null,Od=0,Fd=0;function Bd(){Rl.reset(),Object.keys(Vi).forEach(n=>delete Vi[n]),yf=!1,ho=oa=null,Od=Fd=0,En.mx=En.my=0,En.doDash=En.doJump=!1,de("stick").firstChild.style.transform=""}function EE(){an="intermission",Kn=!1,z0(),Bd(),document.pointerLockElement&&document.exitPointerLock(),de("advance").focus({preventScroll:!0})}function q_(){an!=="intermission"||!ot.cutIn||(Bd(),ot.continueFight(),Ud(),Ve(275,640,.092,"square",.037),ta(!0))}de("advance").onclick=q_;de("pause").onclick=xf;document.addEventListener("keydown",n=>{if(!n.target.matches?.("input")){if(n.code==="KeyV"&&!n.repeat){de("audio").click();return}if(an==="intermission"){["Enter","NumpadEnter","Space","Tab"].includes(n.code)&&n.preventDefault(),!n.repeat&&(n.code==="Enter"||n.code==="NumpadEnter")&&q_();return}if(!Kn){if(n.repeat)return;let e=[...An.querySelectorAll(".tile:not(:disabled)")];if(e.length){if(/^[0-9]$/.test(n.key)){e[(Number(n.key)+9)%10]?.click();return}let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[n.code];if(t){if(n.preventDefault(),!e.includes(document.activeElement)){e[0].focus();return}let i=document.activeElement.getBoundingClientRect(),s=1/0,r=null;for(let o of e){let a=o.getBoundingClientRect(),c=a.x+a.width/2-i.x-i.width/2,f=a.y+a.height/2-i.y-i.height/2,h=c*t[0]+f*t[1],u=Math.abs(c*t[1]+f*t[0]);h>9&&h+u*3<s&&(s=h+u*3,r=o)}r?.focus();return}}if(an==="crawl"&&["Enter","Space","Escape"].includes(n.code)){n.preventDefault(),Pd("skip");return}if(n.code==="Escape")if(["pairs","custom","briefing"].includes(an))an==="briefing"&&Ne.mode==="pairs"?Y0("pairs"):q0();else{if(an==="perks")return;an==="pause"||an==="choose"&&An.querySelector("[data-cmd=resume]")?Pd("resume"):G0()}else an==="gallery"&&["ArrowLeft","ArrowRight"].includes(n.code)?Pd(n.code==="ArrowLeft"?"prev":"next"):n.code==="Enter"&&n.target.tagName!=="BUTTON"&&An.querySelector(".btn,.rival")?.click();return}if(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),!n.repeat)switch(z_(),Vi[n.code]=!0,n.code){case"Escape":case"KeyP":xf();break;case"ShiftLeft":case"ShiftRight":En.doDash=!0;break;case"Space":case"KeyJ":En.doJump=!0;break;case"KeyF":Z0();break;case"KeyQ":ot.ability();break;case"KeyE":ot.swap();break;case"KeyR":ot.refill();break;case"Digit1":case"Digit2":case"Digit3":ot.equip(Number(n.key)-1);break}}});document.addEventListener("keyup",n=>delete Vi[n.code]);document.addEventListener("pointerlockerror",()=>{na=!1});document.addEventListener("pointerlockchange",()=>{let n=Rd;na=!1,Rd=document.pointerLockElement===ia,Rl.reset(),En.mx=En.my=0,Rd&&(!Kn||Rn)?document.exitPointerLock():n&&!Rd&&Kn&&!Rn&&xf()});document.addEventListener("visibilitychange",()=>{document.hidden&&xf(),ra()});window.addEventListener("blur",()=>xf());"serviceWorker"in navigator&&!location.hostname.startsWith("127.0.0.1")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});ia.oncontextmenu=n=>n.preventDefault();document.addEventListener("pointerdown",z_,!0);ia.onpointerdown=n=>{Kn&&(n.pointerType==="mouse"&&!kd?(n.button===2&&ot.swap(),n.button===0&&(yf=!0,Z0()),Rn&&(Rn=!1,li.classList.remove("touch")),X_()):(n.clientX<innerWidth*.42&&ho==null?(ho=n.pointerId,J0(n)):oa=n.pointerId,ia.setPointerCapture(n.pointerId)))};var Dd={};function J0(n){let e=de("stick").getBoundingClientRect(),t=n.clientX-e.left-e.width/2,i=n.clientY-e.top-e.height/2,s=Lr(1,Math.hypot(t,i)/(.38*e.width));Od=t/s/(.38*e.width),Fd=-i/s/(.38*e.width),de("stick").firstChild.style.transform="translate("+t/s+"px,"+i/s+"px)"}document.addEventListener("pointerdown",n=>{Dd[n.pointerId]=[n.clientX,n.clientY]},{capture:!0});document.addEventListener("pointermove",n=>{if(Kn){if(n.pointerType==="mouse"){if(Rn||na&&!document.pointerLockElement)return;let e=n.getCoalescedEvents?.();if(e?.length)for(let t of e)Rl.move(t.movementX,t.movementY);else Rl.move(n.movementX,n.movementY)}else if(ho===n.pointerId)J0(n);else if(oa===n.pointerId){let e=Dd[n.pointerId];if(!e)return;En.mx+=(n.clientX-e[0])*3.6*Pr/Lr(innerWidth,innerHeight*.71),En.my+=(n.clientY-e[1])*1.18*Pr/innerHeight,Dd[n.pointerId]=[n.clientX,n.clientY]}}});function Y_(n){delete Dd[n.pointerId],(n.pointerType==="mouse"||n.target===de("blast"))&&(yf=!1),ho===n.pointerId&&(ho=null,Od=Fd=0,de("stick").firstChild.style.transform=""),oa===n.pointerId&&(oa=null)}document.addEventListener("pointerup",Y_);document.addEventListener("pointercancel",Y_);de("stick").onpointerdown=n=>{ho=n.pointerId,n.target.setPointerCapture(ho),J0(n)};de("blast").onpointerdown=n=>{oa==null&&n.pointerType!=="mouse"&&(oa=n.pointerId),n.target.setPointerCapture(n.pointerId),yf=!0,Z0()};de("jump").onpointerdown=()=>En.doJump=!0;de("dash").onpointerdown=()=>En.doDash=!0;de("power").onpointerdown=()=>ot.ability();de("swap").onpointerdown=()=>ot.swap();function Kt(n,e){n.textContent!==e&&(n.textContent=e)}var Gd=n=>de(n).querySelector(".meter i"),RE=Gd("vitals"),CE=Gd("boss"),IE=Gd("skill"),PE=Gd("gun"),is=(n,e)=>n.style.transform="scaleX("+e+")";function Z_(){let n=ot,e=n.boss,t=n.director,i=n.foes.length>1,s=n.cutIn;de("rage").hidden===s&&(de("rage").hidden=!s,li.classList.toggle("intermission",s),s&&EE()),Ne.mode!=="story"&&D0()!==O0&&(O0=D0(),ra());let r=de("stage").firstElementChild;t?Kt(r,t.rest>0&&t.wave?"Coffee break":t.left+" unread"):!i&&n.jesse?Kt(r,e.type==="yariv"?"Dodge Jesse  /  Hit Yariv":"Dodge Jesse too"):!i&&e.type==="gal"&&Kt(r,"Week "+Lr(1,e.week)+"  /  "+(e.reserve?"On base":"In office"));let o=n.foes.find(E=>E.wind>0&&!E.downAt),a=!!o,c=n.foes.flatMap(E=>E.zones),f=c.some(E=>Np(E,n.p)),h=t?t.size?t.left/t.size:0:e.hp/e.max;Kt(de("bossName"),t?t.wave?"Wave "+t.wave+"   /   "+t.title:"Checking for new mail\u2026":e.ghost&&(n.arrival||e.mode==="entrance")?"? ? ?":ii(e.type)+(e.type==="gal"?"  \u2022  "+(e.reserve?"MILUIM":"OFFICE"):"")+"   /   "+Math.ceil(100*h)+"%"),i&&[...de("others").children].forEach((E,L)=>{let k=n.foes[L];is(E.lastElementChild,k.hp/k.max),E.className=k.downAt?"out":k===e?"on":""}),vv(n,de("cracks"),de("denied")),xv(n,de("sprint")),gv(n,de("radar"),ff()),yv(n,de("threats"),ff()),n.time>.025&&(de("lastHP").style.transition=""),is(de("burn").firstElementChild,U1(e)),de("burn").classList.toggle("out",e.burnt>0),de("burn").hidden=!!t||!!e.small,is(de("lastHP"),Wi(1,h));let u=n.boost>0,d=n.tune.bolt,m=n.streak%d===d-1;li.classList.toggle("approach",!!n.introTime),li.classList.toggle("boosted",u),li.classList.toggle("knockout",n.result==="win"),li.classList.toggle("focus",n.focus>0),li.classList.toggle("critical",!!n.crit),li.classList.toggle("chargedShot",m),de("runner").classList.toggle("empty",!!n.dash),is(de("runner").querySelector("i"),1-Wi(1,n.dash/n.tune.dash)),Kt(de("dashStatus"),n.dash?"Dash "+zr(n.dash):Rn?"Dash ready":"Shift  /  Dash"),Kt(de("altitude"),n.result?"":n.high?"2\xD7 DAMAGE   /   "+zr(n.high):n.sticky?"STICKY FLOOR":n.p.grounded?n.p.y>1?"HIGH GROUND":"":"AIRBORNE   /   +50%"),Kt(de("chain"),!n.result&&n.streak>=3?m?"POWER SHOT READY":n.streak+"\xD7   HIT STREAK":""),de("chain").style.opacity=Wi(1,n.streakTime*4),de("chain").style.transform="skew(-8deg) scale("+(1+(e.hit||0)*.85)+")";let l=So(n);Kt(de("rank"),sp[l]),Kt(de("points"),Un(n.points+(Ne.score||0))),Kt(de("times"),"x"+rp(n).toFixed(2).replace(/0$/,"")),is(de("flair").querySelector("i"),n.promoted?n.promoted/5:n.style-l),de("flair").dataset.rank=l,de("flair").style.scale=1+n.rankUp*.4,is(CE,Wi(1,h)),is(RE,n.hp/n.maxHP),is(IE,n.charge/10),is(PE,n.ammo/n.cap),de("boss").classList.toggle("mad",!t&&e.enraged),de("hit").hidden=!n.hit,de("target").style.transform="translate(-50%,-50%) scale("+(1+n.recoil*(n.gun?.81:.31))+")";let x=Kf(n)||nh(n);de("target").style.color=x?"#70fff6":n.onTarget()?"#ffdf42":"#fff",de("target").classList.toggle("lob",n.gun===2);let p=de("warning");if(p.hidden=!a,a){let E=o;Kt(p.firstChild,(i?ii(E.type)+"  \u2022  ":"")+E.label),p.dataset.caller!==(E.delegate||"")&&(p.dataset.caller=E.delegate||"",p.querySelector("img")?.remove(),E.delegate&&p.insertAdjacentHTML("beforeend",zs(E.delegate)));let L=E.zones.length?f?E.move==="cross"?"Dodge diagonally":"Move sideways":"Clear!":E.locked?"Now!":"Dodge the volley";["ruler","discs","return","serve","rally"].includes(E.move)&&(L="Shoot it back!"),E.move==="eggs"&&(L="Shoot the eggs!"),E.move==="papers"&&(L="Shoot the papers back!"),E.move==="prompt"&&(L="Keep strafing"),E.move==="horizon"&&(L="Jump the edge!"),["soda","bread","fetch"].includes(E.move)&&(L="Leave the circles"),E.move==="paperJam"&&(L="Slip between the pages"),E.move==="cans"&&(L="Keep moving"),E.move==="tasks"&&(L="Shoot the blue ones back!"),E.move==="hallucinate"&&(L="Dodge the solid ones"),E.move==="chairs"&&(L="Shoot the chairs!"),E.move==="stomp"&&(L="Jump!");let k=E.move==="papers"?"he":"en";p.firstChild.lang!==k&&(p.firstChild.lang=k),(E.reserve||E.move==="riff"||E.move==="solo")&&(L="Jump or strafe"),(E.move==="fill"||E.move==="encore")&&(L=f?"Keep moving":"Clear!"),Kt(p.children[1],L),p.classList.toggle("clear",L==="Clear!"),p.classList.toggle("now",!!E.locked),is(p.children[2],E.wind/E.delay)}let g=n.talker||e,v=ah(Xn(n.p,g)-n.p.a),S=de("bubble");if(S.hidden=!n.talk||!!g.wind&&!(n.voiced>n.time)||!!g.downAt||Math.abs(v)>ff()*.95,!S.hidden){Kt(S,n.banter);let E=A_(g),L=E.x<-.12?1:-1,k=innerWidth<=innerHeight,U=k?12:Math.min(23,14*innerHeight/innerWidth+5),G=50+50*E.x+U*L;S.classList.toggle("right",L>0),S.style.left=Lr(20,Wi(80,G))+"%",S.style.top=Lr(23,Wi(41,50-50*E.y-(k?6:1)))+"%"}let _=o||e,A=ah(Xn(n.p,_)-n.p.a),M=de("behind"),y=_.ghost?"? ? ?":ii(_.type);Kt(M,!t&&Math.abs(A)>ff()&&!n.result?A<0?"\u25C0  "+y:y+"  \u25B6":""),M.classList.toggle("left",A<0),de("blood").style.color=n.ouch?"#ff2025":"#39faf0",de("blood").style.opacity=n.ouch?n.ouch*2.4:n.shield?.33:n.rush?.25:f?.18:n.high?.12:0,f&&!n.shield&&!n.rush?de("blood").style.color="#ff2840":!n.ouch&&n.high&&(de("blood").style.color="#ffc21f"),Kt(de("pop"),n.result?n.result==="win"?"K.O.!":"DOWN!":n.popTime>0?n.banner:"");let b=n.time-n.began,N=n.arrival?Rn?"Press fire to skip":"Click to skip":n.introTime?"Blue pads launch   \u2022   Gold tokens double damage":!n.rounds&&b<5?Rn?"Drag Fire to aim and shoot":"Aim with mouse   \u2022   Click to fire":n.reload?"Reloading\u2026":x?"Fire to return!":!t&&vo(n)&&!n.onTarget()?vo(n)?.block.solid?"Jump to climb   /   Dash to flank":"Break cover for supplies":b<6&&!a?Rn?"Jump over shots   /   Dash to counter":"Space   \u2022   Jump      /      Shift   \u2022   Dash":"",P=de("pounce");if(P.hidden=!n.jesse?.mark,!P.hidden){let E=!tp(n);P.classList.toggle("clear",E),Kt(P.querySelector("span"),E?"Clear!":"Pounce \u2022 Dodge!"),is(P.querySelector("i"),Lf(n.jesse))}let I=n.boss===n.sasson&&n.sasson.mode==="entrance"&&!n.result,C=de("card"),w=!!n.arrival?.named;w&&C.hidden&&(C.style.setProperty("--color",e.data.color),C.innerHTML="<small>"+n.data.title+"</small><b>"+ii(e.type)+"</b><span>"+n.arrival.title+"</span>"),C.hidden===w&&(C.hidden=!w),li.classList.toggle("opening",I),li.classList.toggle("arriving",!!n.arrival),de("pop").classList.toggle("title",I&&n.banner[1]===" "),Kt(de("hint"),I||n.result||a||n.popTime||!P.hidden?"":N),Kt(de("hp"),n.hp+" HP"),Kt(de("gunname"),u?"Rapid "+Math.ceil(n.boost)+"s":["CC-9000","Panini","PDF-614"][n.gun]),Kt(de("ammo"),n.ammo+" / "+n.cap),Kt(de("ability"),n.shield?"Shield active":n.charge===10?Rn?"Tap shield":"Q   \u2022   Shield ready":"Shield"),Kt(de("skill").children[1],n.shield?zr(n.shield):Nd(n.charge*10)+"%"),de("skill").classList.toggle("charged",n.charge===10||n.shield>0),de("vitals").classList.toggle("low",n.hp<n.maxHP*.34),de("power").style.opacity=n.charge===10?1:.52,de("dash").style.opacity=n.dash?.48:1,n.perkDue&&!n.result&&Kn&&(n.perkDue=!1,H_("Wave "+t.wave+" cleared","Pick a <span>perk</span>","<b>"+Un(n.points)+"</b> points so far"))}var F0=0;function J_(n){requestAnimationFrame(J_);let e=Wi(.1,Lr(1e-4,(n-F0)/1e3));if(F0=n,co&&O_(e),!!Kn){for(Rl.flush(En,Pr),En.x=+!!Vi.KeyD-+!!Vi.KeyA+Od,En.y=+!!(Vi.KeyW||Vi.ArrowUp)-+!!(Vi.KeyS||Vi.ArrowDown)+Fd,En.turn=+!!Vi.ArrowRight-+!!Vi.ArrowLeft,En.fire=!!(yf||Vi.KeyF);Kn&&e>0;){let t=Wi(e,.02);ot.step(t,En),e-=t}Kn&&((!ot.cutIn||de("rage").hidden)&&Ed(ot),Z_())}}Promise.all([b_,document.fonts.load("32px Impactful"),document.fonts.load("24px Display"),document.fonts.load("48px Hebrew","\u05DB\u05E9\u05E8\u05D5\u05EA")]).then(([n])=>{if(!n)throw new Error("Texture missing");let e=new URLSearchParams(location.search),t=e.get("cam");Fr.includes(t)?N0(Fr.indexOf(t)):(P_=Yg(e))?vE():e.has("daily")?G_():e.has("modes")?q0():["overtime","inbox","pairs","custom"].includes(e.get("mode"))?Y0(e.get("mode")):e.has("levels")?U_():Ls.includes(e.get("boss"))?wl(Ls.indexOf(e.get("boss")),!0):e.get("boss")==="amir"&&mf()?wl(9,!0):G0(),requestAnimationFrame(J_)}).catch(n=>{console.error(n),An.innerHTML='<div><h2>Paper jam</h2><p class="summary">Some game files failed to load. Check your connection and reload.</p></div>'});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
