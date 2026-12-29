var Ms=[{id:"gal",title:"Alternate-Week Dictator",room:"The throne room",wall:0,color:"#ffc64a",base:"#36174e",icon:"gag3",emblem:4,line:"\u201COne week I report for duty. The next week you report to me.\u201D",tip:"Dodge the stamp. When Gal gets called up for miluim, duck behind a crate to block the M16.",ko:"Gal is out of office. For urgent matters, contact Gal.",loss:"Your request to win was declined by Gal, then escalated to Gal.",moves:["stamp","saucers","stamp","soda"],enrage:"He\u2019s still green on Teams."},{id:"elad",title:"Head of Global Denial",room:"The edge of the world",wall:1,color:"#65ffe2",base:"#093147",icon:10,emblem:10,line:"\u201CThe horizon is flat. I checked with the ruler in PowerPoint.\u201D",tip:"Shoot Earth back at Elad or jump the disc. Watch for the return trip.",ko:"Elad has requested a rematch on a two-dimensional engine.",loss:"You fell off the edge. Elad just got 58 more minutes of material.",moves:["ruler","discs","ruler","return"],enrage:"He\u2019s got a backup Earth."},{id:"michael",title:"The Phuket Clinch",room:"Koh No Carbs",wall:2,color:"#ffc540",base:"#8e3224",icon:11,emblem:"gag5",line:"\u201CI moved to Thailand to fight. Do you know how hard it is to dodge rice?\u201D",tip:"Lure his punch into a red pad, then hit him with the Panini while he\u2019s stunned.",ko:"The judges award the fight to a slice of sourdough. Michael appeals on net carbs.",loss:"Michael logged you as 0 g carbs and 38 g protein.",moves:["clinch","bread","clinch","combo"],enrage:"Someone put sugar in the marinade."},{id:"sean",title:"The Token Incinerator",room:"The $50,000 egg",wall:3,color:"#aaff46",base:"#143e42",icon:"gag0",emblem:2,line:"\u201CI told the AI to hide an Easter egg. It hid the invoice instead.\u201D",tip:"Shoot the gold eggs back at Sean before they hatch into angry chickens.",ko:"Sean has hit the free tier. His next comeback is available in 23 hours.",loss:"Sean billed this attempt to your cost center.",moves:["hatch","prompt","hatch","eggs"],enrage:"He found another API key."},{id:"daniel",title:"One-Man Jam Band",room:"Six slots \u2022 Six strings",wall:4,color:"#ffa742",base:"#501c22",icon:3,emblem:"gag1",line:"\u201CThe band broke up. I\u2019m still in both group chats.\u201D",tip:"Jump over guitar waves. Keep moving through all four drum hits.",ko:"Daniel fired the drummer. The guitarist is taking it personally.",loss:"You asked for a little less volume. He added a second drummer.",moves:["riff","fill","solo","encore"],enrage:"Creative differences with himself."},{id:"yehuda",title:"Steakholder Review",room:"Border control \u2022 Ribeye",wall:5,color:"#90e6ff",base:"#203750",icon:5,emblem:"gag6",line:"\u201CThe steak has papers. Where did the cow spend the summer of 2019?\u201D",tip:"Jump or dodge the scanner beams to avoid a full steak inspection.",ko:"Yehuda cleared the cow. The grill has been called in for a second interview.",loss:"Nice certificate. Now bring the original, signed by the cow.",moves:["scan","steak","cross","audit"],enrage:"He brought a backup generator."},{id:"tal",title:"Platinum by Birth",room:"Seat 1A \u2022 Private airspace",wall:6,color:"#ffe29a",base:"#553348",icon:9,emblem:"gag4",line:"\u201CWhat do you mean, shared server? I\u2019ll buy the other half.\u201D",tip:"Stay off the red carpet. Watch for champagne charges between pours.",ko:"Tal accepted second place after confirming it comes with lounge access.",loss:"You have been upgraded to a later flight.",moves:["carpet","fizz","upgrade","fizz"],enrage:"He\u2019s buying the whole arena."},{id:"yaron",title:"Return to Sender",room:"Lux Invitational",wall:8,color:"#ff87ce",base:"#272360",icon:"gag8",emblem:7,line:"\u201CCall it ping-pong one more time. Menash, book Lux. He\u2019s paying.\u201D",tip:"Fire at the ball to return a serve. Miss and it can still get you on the bounce.",ko:"Yaron insists that was warm-up. Lux insists a reservation is a reservation.",loss:"The score is love\u2013eleven. The bill is yours.",moves:["serve","smash","rally","serve"],enrage:"Somebody said ping-pong."},{id:"yariv",title:"The Final Out of Office",room:"Mandatory beach sync",wall:7,color:"#61ffe2",base:"#18405a",icon:"gag7",emblem:8,line:"\u201CI\u2019m on leave. Why is nobody else on my 6 a.m. call?\u201D",tip:"Dodge the calendar invites and the attacks Yariv delegates to his team.",ko:"Yariv finally turned off his phone. Jesse has taken over performance reviews.",loss:"Meeting extended by 15 minutes. This event repeats forever.",moves:["sync","handover","pto","sync"],enrage:"All eight direct reports joined."}],ai=Ms.map(n=>n.id),_f={burst:"M16 \u2022 Miluim",sweep:"Covering fire",stamp:"Leave denied",saucers:"Alien offsite",soda:"Soda on tap",ruler:"Flat Earth",discs:"Parallel worlds",return:"Triple orbit",clinch:"Superman punch",bread:"Bread uppercut",combo:"Three-piece combo",hatch:"Nested prompts",prompt:"Token overflow",eggs:"Shell script",riff:"Power chords",fill:"Drum fill",solo:"Guitar solo",encore:"Encore",scan:"Meat inspection",steak:"Ribeye express",cross:"Cross-examination",audit:"Show your papers",carpet:"Red carpet",fizz:"Vintage volley",upgrade:"Priority boarding",serve:"Power serve",smash:"Match point",rally:"Best of 99",sync:"Recurring invite",handover:"614-page handover",pto:"Paid time off"};var sr={jesse:["Pet Jesse","I reviewed all 614 pages.","You missed one thing. Second dinner.",-1,"PERFORMANCE REVIEW","GOOD HUMAN"],gal:["Approve early leave","Yariv\u2019s plane left the gate. I\u2019m in charge.","I\u2019m off to miluim. I\u2019ve appointed myself as my replacement.",3,"MINISTRY OF GAL","EARLY LEAVE"],yariv:["Join quick sync","Why is nobody online?","My background? No, the office is the fake one.",7,"MANDATORY BEACH CALL","PTO GRANTED"],elad:["Draw a curve","If Earth spins, why is the marker still here?","I need to speak to whoever made this whiteboard.",3,"THE HORIZON INCIDENT","MAP FLATTENED"],sean:["Run one more prompt","It said the egg would be free range.","It meant the price range.",0,"THE GOLDEN INVOICE","TOKENS REFUNDED"],yehuda:["Scan cow passport","There\u2019s a gap in her CV.","Three months in a field. Which field?",6,"PASSPORT CONTROL","STEAK CLEARED"],michael:["Ring the bell","Phuket. Round one. Me versus one carb.","The bread came out swinging.",5,"CRUMB FIGHT","KETO KO"],tal:["Downgrade Tal","My luggage flies business.","It knows what it did.",4,"BOARDING DENIED","UPGRADE FEE"],yaron:["Call it ping-pong","I\u2019m here for serious table tennis training.","We\u2019re going to settle this at Lux.",8,"DISCIPLINARY HEARING","MATCH POINT"],daniel:["Soundcheck","They asked me to bring the band.","And if we\u2019re going to jam, we\u2019ll need toast.",1,"SIX STRINGS \u2022 SIX SLOTS","ENCORE"]};function yf(n){let e=n.clock%4.5;return n.h==="daniel"?n.activated<0?[0,1,2,3,0,1,2,3,1,2,3][Math.floor(e*4)]:[5,4,6,4,5,6,7,7,4,5,6,7,7,7,7,7][Math.floor(n.age*5)]:n.h==="elad"?n.activated>=0?5:e<.33?0:e<.88?1:e<1.29?2:e<1.62?3:e<1.89?2:e<2.45?3:e<2.9?4:5:n.h==="gal"?n.activated>=0?[1,2,3,3,4,5][Math.min(5,Math.floor(n.age*9))]:[0,0,1,1,2,3,3,4,5,5,5][Math.floor(e/4.5*11)]:Math.floor(n.clock*(n.h==="michael"?7:3.1))%6}function vf(n,e,t){let{h:i,clock:s,age:r}=e,o=e.activated>=0,a=s%4.5,l="#42ffd1",c="#08142a",u="#fb3852",h="#ffd144",f="#fff4d6",p=(M,R=0,v=0,g=960,_=416)=>{n.fillStyle=M,n.fillRect(R,v,g,_)},x=(M,R,v,g,_=f,L=608,T="Display")=>{n.fillStyle=_,n.font=g+"px "+T,n.textAlign="center",n.fillText(M,R,v,L)},y=(M,R,v,g,_=0)=>{n.save(),n.translate(R,v),n.rotate(_),n.drawImage(t,M%3*320,Math.floor(M/3)*320,320,320,-g/2,-g/2,g,g),n.restore()},d=(M,R,v,g=1)=>{n.lineJoin="round",n.lineCap="round",n.beginPath(),n.strokeStyle=M,n.lineWidth=R,n.moveTo(...v[0]);let _=Math.min(v.length-1,Math.max(0,g*(v.length-1)));for(let L=1;L<=Math.ceil(_);L++){let[T,E]=v[L-1],[P,A]=v[L],U=Math.min(1,_-L+1);n.lineTo(T+U*(P-T),E+U*(A-E))}n.stroke()},m=(M,R,v,g=313,_=u)=>{n.save(),n.translate(R,v),n.rotate(-.145),p(f,-g/2,-37,g,74),n.strokeStyle=_,n.lineWidth=7,n.strokeRect(-g/2,-37,g,74),x(M,0,21,56,_,g-22,"Impactful"),n.restore()};p(c);for(let M=0;M<960;M+=36)p("#112445",M,0,2,416);for(let M=0;M<416;M+=36)p("#112445",0,M,960,2);let S=a<2.4?sr[i][1]:sr[i][2];if(i==="elad"){p("#f4f2df");for(let g=0;g<960;g+=32)p("#c5d7d6",g,0,1,416);for(let g=0;g<416;g+=32)p("#c5d7d6",0,g,960,1);let M="#183991",R="#c32033",v=o?4:a;x("EARTH   /   SIDE VIEW",580,69,51,M,596),d(M,6,[[342,79],[805,76]],v*1.7),d(R,10,[[303,210],[454,209],[680,213],[890,211]],(v-.54)*1.6),d(R,5,[[890,211],[841,232],[610,241],[380,232],[303,210]],(v-1.12)*2.8),d(M,5,[[346,206],[380,151],[416,205],[443,169],[482,206]],(v-1.45)*2),d(M,6,[[713,207],[713,152],[774,152],[774,210],[774,182],[826,182],[826,210]],(v-1.75)*3),v>1.98&&x("TLV",759,143,35,M),v>2.3&&d(M,5,[[530,300],[658,302],[858,248],[828,246],[858,248],[838,274]],(v-2.3)*2),v>2.75&&x("WHERE\u2019S THE CURVE?",577,360,56,R,659),o&&(d("#019b71",12,Array.from({length:42},(g,_)=>[292+_*15,225-117*Math.sin(_*Math.PI/41)]),r*2.5),r>.44&&m("BAD MARKER",604,274,368)),p("#466077",0,398,960,18),p("#de273f",500,383,92,15),p(M,602,383,61,15);return}p("#051022",0,0,960,73),x(i.toUpperCase()+"   /   "+sr[i][4],562,55,47,l,726,"Impactful");let I=620;if(i==="jesse"){x("DINNER   /   18:00",614,151,55,h),x(o?"GOOD HUMAN":"UNDER REVIEW",614,231,73,f,573,"Impactful");for(let M=0;M<5;M++){let R=o||s>1+M*.27,v=410+M*100,g=290+Math.sin(6*s+M)*5;n.fillStyle=R?h:"#3b4764";for(let _=0;_<4;_++)n.beginPath(),n.ellipse(v-21+_*14,g-12-10*Math.sin(_*Math.PI/3),5.5,8,(_-1.5)*.33,0,7),n.fill();n.beginPath(),n.ellipse(v,g+6,18,13,0,0,7),n.fill()}S=o?"Promotion approved. Bring snacks.":"Supervisor   /   Jesse from Canine Resources"}else if(i==="gal")p(f,305,92,600,244),x("YARIV   \u2708   OFFLINE",606,145,43,c),x("ACTING TEAM LEAD",607,192,37,c),x("GAL",610,289,102,"#6942ae",300,"Impactful"),(a>2.05||o)&&m(o?"LEAVE DENIED":"APPROVED BY GAL",626,249,o?428:505),(o||a>2.8)&&y(3,833,158+12*Math.sin(7*s),129,.18),S=o?"Gal rejected your appeal to Gal.":"First order of business. Promote Gal.",r>1.29&&(p("#202c22",305,92,600,244),x("WEEK 2    /    MILUIM",605,144,42,h),x("ACTING TEAM LEAD",607,194,36,f),m("ALSO GAL",605,258,417,"#174c38"),S="New reporting line. Same guy.");else if(i==="sean")y(0,776,209+Math.sin(s*8)*20,234+15*Math.sin(19*s)),x("COST PER EGG",453,149,46,h,330),x("$"+(o?"0":Math.floor(5e4+1729*s).toLocaleString("en-US")),455,254,84,f,332,"Impactful"),o&&m("FREE TRIAL",542,270),S=o?"The chicken is now a paid contractor.":"Prompt 1 of 50,000   /   Boil an egg.";else if(i==="yariv"){let M=o?1:Math.sin(s*2);y(7,471,211,253,.057*M),x("QUICK SYNC",749,153,47,h,310),x(o?"DECLINED":"06:"+(10+Math.floor(s)%50)+":00",749,243,72,f,316,"Impactful"),S=o?"Host left the meeting. Host is still typing.":"You\u2019re on mute. I can still hear the sea."}else if(i==="yehuda")y(6,476,206,231,.08*Math.sin(s*4)),x("COW  0007",760,149,56,h,304),x("COUNTRY OF ORIGIN",760,206,38,f,306),x("\u201CMOO\u201D",760,287,70,l,300,"Impactful"),p("#56ffbb",347,105+188*Math.abs(Math.sin(s*2)),256,6),o&&m("PLATE DENIED",667,251,398),S=o?"Steak cleared. Plate held for questioning.":"I asked for the original. This is a photocow.";else if(i==="michael"){let M=Math.max(0,Math.sin(s*3.24))**4;(!o||r<.7)&&y(5,o?535+r*665:538+M*95,210-35*M-(o?175*Math.sin(r*5):0),211,o?r*13:M*.45),x(o?"KO!":"VS",817,220,92,h,151,"Impactful"),x("1 CARB",816,282,38,f,173),S=o?"The gluten has left the building.":"Phuket fight night   /   The weigh-in was in grams."}else if(i==="tal")y(4,484,206+8*Math.sin(s*5),220,.11*Math.sin(s*2)),x("ECONOMY",767,168,62,f,344,"Impactful"),x("Seat 38B",768,248,58,h,336),o&&m("BOUGHT AIRLINE",665,252,514),S=o?"It was cheaper than changing the ticket.":"I paid for the window. Why is there a wing?";else if(i==="yaron")y(8,481,216,223,.21*Math.sin(s*9)),x("PING-PONG",766,168,56,h,328),d(u,11,[[602,167],[930,132]],a*2),x("TABLE TENNIS",764,263,62,f,340,"Impactful"),o&&m("LUX ON YOU",650,203,367),S=o?"Menash, make that a table for three.":"One more word and you\u2019re paying for lunch.";else{for(let M=0;M<33;M++){let R=18+Math.pow(Math.sin(s*9+M*.56),4)*95;p(M%2?"#6a1843":"#84321e",329+M*19,338-R,13,R)}x("LEAD GUITAR",527,142,44,h),x("DANIEL",783,144,54,f,250,"Impactful"),x("DRUMS",527,216,44,h),x(o?"DANIEL":"???",783,218,54,f,250,"Impactful"),r>.77&&(y(1,660,266,168,.12*Math.sin(r*12)),m("SOLD OUT",778,276,271)),S=o?"The drummer would like a word with the guitarist.":"Opening for Daniel tonight\u2026 Daniel."}p(o?"#cb2946":"#24385a",0,338,960,78),x(S,I,392,43,f,646)}var Yi=["gal","elad","michael","yehuda","tal","yariv","sean","daniel","yaron","jesse"];function Sf(n){let e=[],t=[],i=[];function s(h,f,p,x,y,d="deck",m=""){let S=m.endsWith("x"),I=m.startsWith("-")?1:-1;e.push({x:h,z:f,rx:p/2,rz:x/2,height:y,style:d,solid:!0,ax:m&&S?y*I/p:0,az:m&&!S?y*I/x:0})}let r=(h,f,p,x,y,d)=>s(h,f,p,x,y,"ramp",d),o=(h,f,p=1.16,x=5.85)=>s(h,f,p,p,x,"post"),a=(h,f)=>t.push({x:h,z:f}),l=(h,f)=>i.push({x:h,z:f,wait:0}),c,u;switch(n){case"gal":c=12.2,u=11.6,s(0,-8.8,12,3.8,1.5),r(0,-5.65,4.2,2.5,1.5,"z"),s(0,-9.38,5,2.6,2.62),l(0,-9.3);for(let h of[-1,1])s(7.95*h,-3.9,3.9,13.6,1.5),r(7.95*h,4.65,3.9,3.5,1.5,"z"),o(5.25*h,-3.93),o(5.43*h,5.96,1.37),a(4.62*h,-.9),l(7.96*h,.65);s(0,9,8,2.8,1.15);break;case"elad":c=11.6,u=13.1;for(let h of[-1,1])s(h*7.9,h*.75,3.8,13,1.34),r(h*7.9,h*9.05,3.8,3.6,1.34,h>0?"z":"-z"),s(h*3.8,h*9.5,4.4,3.8,1.4),s(h*6.45,-h*6.83,5,2.16,2.58),l(h*6.45,-h*6.78),a(h*4.87,-h*3.4),o(-h*3.92,h*5.92,1.32);s(0,-10.4,5.4,3.3,1.52),r(0,-7.3,3.1,2.9,1.52,"z");break;case"michael":c=11.1,u=10.15;for(let h of[-1,1]){s(0,h*7.47,8,2.94,1.3),l(0,h*7.28),r(0,h*5,3.8,2,1.3,h<0?"z":"-z");for(let f of[-1,1])o(4.88*h,4.84*f,.94,4.22),s(h*7.7,4.63*f,3.28,4.6,1.15);a(h*4.85,0),s(h*7.7,0,3.28,4.66,2.45)}break;case"sean":c=13.55,u=11.45;for(let h of[-1,1]){for(let f of[-1,1])o(6.66*h,4.55*f,1.51,5.85),o(10.98*h,1.55*f,1.37,4.65);s(6.66*h,0,1.51,7.6,1.22),s(9.13*h,0,3.42,11.2,2.55),l(9.13*h,0),r(9.13*h,7.7*h,3.42,4.2,2.55,h>0?"z":"-z"),a(5.32*h,2.62*h),s(1.9*h,-8.13*h,6.65,2.8,1.48)}break;case"daniel":c=13.9,u=11.85,s(0,-8.23,17,4.62,1.35),r(0,-4.61,3.2,2.62,1.35,"z"),s(0,-9,6.35,2.94,2.48),l(0,-8.81);for(let h of[-1,1])o(h*6.14,-2.63,1.39,5.84),o(h*6.14,4.64,1.39,5.84),s(h*9.28,.06,4.9,3.25,1.33),r(h*9.28,3.4,4.9,3.43,1.33,"z"),l(h*9.28,0),a(h*4.13,-4.26);s(0,8.56,7.84,3.37,1.5);break;case"yehuda":c=10.9,u=14.85;for(let h of[-1,1])s(h*6.83,-3.2*h,2.8,11.2,1.4),r(h*6.83,3.91*h,2.8,3.02,1.4,h>0?"z":"-z"),o(4.21*h,-4.12*h,1.22),o(4.21*h,-8.15*h,1.22),s(2.82*h,10.89*h,9.3,4,1.39),r(1.2*h,7.41*h,3.1,2.96,1.39,h>0?"-z":"z"),s(6.73*h,-7.33*h,3.14,2.94,2.6),l(6.73*h,-7.33*h),a(4.13*h,-6.08*h);break;case"tal":c=11.28,u=14.5;for(let h of[-1,1]){s(0,h*10.39,12.52,5.42,1.55),s(0,h*11.68,6.16,2.82,2.65),l(0,h*11.68),a(0,h*6.42);for(let f of[-1,1])r(f*4.65,h*5.99,3.04,3.38,1.55,h>0?"-z":"z"),o(f*5.65,h*2.52,.94,6.37);s(8.03*h,0,3.44,12.54,1.22)}break;case"yaron":c=14.15,u=10.62;for(let h of[-1,1]){s(h*9.33,0,6.72,12.36,1.18),s(h*11.21,0,2.96,12.36,2.32),l(h*11,0),a(h*4.58,0),r(h*7.85,7.4*h,3.76,2.44,1.18,h>0?"z":"-z");for(let f of[-1,1])o(h*4.85,f*4.68,.9,4.8);s(0,h*7.88,6.9,2.36,1.4)}break;case"yariv":c=13.85,u=13.65;for(let h of[-1,1])for(let f of[-1,1])s(8.12*h,8.12*f,7,6.78,1.34),s(9.68*h,9.64*f,3.88,3.74,2.4),o(6.38*h,6.64*f,.95,5.3),l(9.23*h,9.27*f),h===f?(r(8.25*h,3.02*f,3.15,3.42,1.34,f>0?"-z":"z"),a(3.23*h,6*f)):(r(2.94*h,8.39*f,3.36,3.2,1.34,h>0?"-x":"x"),a(6*h,3.16*f));break}return{w:c,h:u,x:c-.94,z:u-.94,terrain:e,pads:t,prizes:i}}function bs(n,e,t,i=0){return!n.ax&&!n.az?n.height:Math.max(0,Math.min(n.height,n.height*.5+n.ax*(e-n.x)+n.az*(t-n.z)+i*(Math.abs(n.ax)+Math.abs(n.az))))}function li(n,e,t,i=0,s=1/0){let r=0;for(let o of n.solids){if(!o.solid&&!o.hp||Math.abs(o.x-e)>o.rx+i||Math.abs(o.z-t)>o.rz+i)continue;let a=bs(o,e,t,i);a<=s&&(r=Math.max(r,a))}return r}var{max:rr,min:Mf,hypot:ho,abs:co,sin:bf,PI:Tf}=Math;function wf(n,e){let t=n.p;n.land=rr(0,n.land-e),n.padLock=rr(0,n.padLock-e),n.jumpBuffer=rr(0,n.jumpBuffer-e),n.high=rr(0,n.high-e),n.grace=t.grounded?.095:rr(0,n.grace-e);let i=n.room.pads.find(r=>ho(r.x-t.x,r.z-t.z)<.89);i||(n.lastPad=null);let s=!n.padLock&&t.grounded&&t.y<.1&&i!==n.lastPad&&i;(s||n.jumpBuffer&&n.grace)&&(n.jumpBuffer=n.grace=0,t.grounded=!1,t.vy=s?12.8:8.6,n.stuck=0,n.audio(s?"launch":"hop"),s&&(n.lastPad=s,n.padLock=.98,n.pop("FAST TRACK!",.45),n.burst(t,null,11,.13,3604479)))}function Af(n,e){let t=n.p,i=t.y;t.y+=t.vy*e-11*e*e,t.vy-=22*e;let s=li(n.room,t.x,t.z,.29,i+(t.grounded?.21:.012));t.y<=s||t.grounded&&i-s<.212?(!t.grounded&&t.vy<-3.4&&(n.land=.205,n.audio("land",Mf(.42,-t.vy*.03))),t.y=s,t.vy=0,t.grounded=!0):t.grounded=!1;for(let r of n.room.prizes)r.wait=rr(0,r.wait-e),!r.wait&&ho(t.x-r.x,t.z-r.z)<1.1&&co(t.y-r.y)<1.3&&(r.wait=14,n.high=6,n.ammo=n.cap,n.reload=0,n.dash=0,n.audio("upgrade",.62,1.38),n.pop("PROMOTED   /   DOUBLE DAMAGE",1.2),n.burst(r,null,15,r.y+.89,16761397))}function Ta(n,e){let{p:t,boss:i,room:s}=n,r=1/0,o;if(e)for(let a of s.prizes){let l=ho(a.x-t.x,a.z-t.z),c=co(l-8.4)+ho(a.x-i.x,a.z-i.z)*.23+co(a.x)*.47+(a.z>0?4:0);l>3&&c<r&&(r=c,o={x:a.x,z:a.z,y:a.y})}else for(let a=0;a<72;a++){let l=a<24?4:a<48?6.3:8.1,c=a*Tf/12,u=t.x+Math.cos(c)*l,h=t.z+bf(c)*l;if(co(u)>s.x-.42||co(h)>s.z-.42||li(s,u,h,.53))continue;let f=ho(u-i.x,h-i.z)+2*(l-4);f<r&&(r=f,o={x:u,z:h,y:0})}if(!o){e||(i.perch=!0);return}i.route=null,i.wind=0,i.rush=0,i.speed=0,i.recover=0,i.change=0,i.strike=0,i.muzzle=0,i.pulse=0,i.release=0,e&&(n.zones=[],n.shots=[],n.queued=[]),i.flight={from:{x:i.x,y:i.y,z:i.z},to:o,t:0,duration:e?.95:.81,retreat:e},n.audio("launch")}function Ef(n,e){let t=n.boss,i=t.flight,{from:s,to:r}=i;i.t=Mf(1,i.t+e/i.duration);let o=i.t;for(let a of["x","y","z"])t[a]=s[a]+(r[a]-s[a])*o;t.y+=bf(o*Tf)*2.72,o===1&&(t.y=r.y,t.flight=null,t.perch=i.retreat,t.move="",t.cd=.55,t.recover=.43,t.exposed=.49,n.audio("land",.48),n.burst(t,null,14,t.y+.12,n.data.color))}var Xm={gal:[[-2.7,-.23,1.34],[2.7,-.23,1.34],[-4.18,3,1.12],[4.18,3,1.12],[-1,-3.65,1.23],[1,-3.65,1.23]],elad:[[-2.52,-.58,1.2],[2.6,.14,1.22],[-3.68,2.96,1.39],[3.5,-3.36,1.39],[-.6,-4.69,1.23],[.6,5.08,1.1]],michael:[[-2.49,-.45,1.08],[2.49,-.45,1.08],[-3.34,3.28,1.13],[3.34,3.28,1.13]],sean:[[-2.75,-.4,1.31],[-4.15,-.4,1.31],[2.86,.17,1.28],[4.26,.17,1.28],[-1.84,-3.85,1.18],[1.84,-3.85,1.18],[-2.41,4,1.08],[2.41,4,1.08]],daniel:[[-2.54,-.53,1.32],[2.54,-.53,1.32],[-4.51,-2.52,1.46],[4.51,-2.52,1.46],[-4.76,2.47,1.2],[4.76,2.47,1.2]],yehuda:[[-2.36,.12,1.2],[2.36,-.47,1.2],[-2.36,-1.18,1.2],[2.36,-1.77,1.2],[-2.6,4.05,1.27],[3.5,4.05,1.27],[0,-5.1,1.36]],tal:[[-2.49,-.12,1.33],[2.49,-.12,1.33],[-2.14,-3.89,1.33],[2.14,-3.89,1.33],[-2.14,4.25,1.33],[2.14,4.25,1.33]],yaron:[[-3.28,-.52,1.16],[3.28,-.52,1.16],[0,-3.85,1.12],[-4.76,2.5,1.07],[4.76,2.5,1.07]],yariv:[[-2.7,-.54,1.32],[2.65,.07,1.34],[-4.41,-3.29,1.23],[4.41,3.41,1.23],[1.43,-4.69,1.28],[-1.43,4.99,1.28],[-4.62,2.43,1.25],[4.62,-2.43,1.25]]},{abs:Zi,min:uo,max:Ji,sin:Rf,cos:Cf,hypot:If}=Math;function Pf(n){let e=Sf(n);e.blocks=Xm[n].map(([t,i,s],r)=>({x:t,z:i,r:s/2,rx:s/2,rz:s/2,height:Ji(1.13,s*.94),hp:3,loot:r%2,flash:0,drop:!1})),e.solids=[...e.blocks,...e.terrain];for(let t of e.prizes)t.y=li(e,t.x,t.z);return e}function wa(n,e,t,i,s,r=0,o=0,a=.865+(e.y||0)){let l=null;for(let c of n.solids){if(!c.solid&&!c.hp)continue;let u=c.x-e.x,h=c.z-e.z,f=c.rx+r,p=c.rz+r,x=0,y=s;if(Zi(t)<1e-7){if(Zi(u)>f)continue}else{let S=u/t,I=f/Zi(t);x=Ji(x,S-I),y=uo(y,S+I)}if(Zi(i)<1e-7){if(Zi(h)>p)continue}else{let S=h/i,I=p/Zi(i);x=Ji(x,S-I),y=uo(y,S+I)}if(x>y||y<1e-4)continue;let d=a+x*o,m=bs(c,e.x+x*t,e.z+x*i);if(d>m){let S=(c.ax||0)*t+(c.az||0)*i-o;if(S<=0||(x+=(d-m)/S,x>y||a+o*x>c.height+.001))continue}a+x*o<0||(l=c,s=x)}return l?{block:l,range:s}:null}function Hn(n,e,t,i=0,s=.865+(e.y||0),r=.865+(t.y||0)){return wa(n,e,t.x-e.x,t.z-e.z,1,i,r-s,s)}function Ts(n){let{p:e,room:t}=n;return wa(t,e,Rf(e.a),-Cf(e.a),48,0,Math.tan(e.pitch))}function Ii(n,e,t,i){if(e.solid){n.burst(i,null,3,i.y??.8,16764543);return}if(e.hp){if(e.flash=.126,e.hp=Ji(0,e.hp-t),e.hp){n.audio("clink",.31,1.17),n.burst(i,null,4,.87,16763751);return}e.drop=!0,e.at=n.time,n.fx.push({shock:!0,x:e.x,z:e.z,life:.365,ttl:.365}),!n.result&&If(n.boss.x-e.x,n.boss.z-e.z)<2.28&&(n.hurt(36,!0),n.boss.exposed=.89,n.result||n.pop("CHAIN REACTION!   \u221236",.72)),n.audio("crash",.42,1.37),n.burst(e,null,10,e.height*.6,e.loot?3668479:16741964);for(let s=0;s<11;s++){let r=s*2.4,o=.56+s%4*.45;n.fx.push({x:e.x,z:e.z,y:e.height*.61,vx:o*Rf(r),vz:o*Cf(r),vy:s%5*.53,chip:!0,life:.55,ttl:.55})}n.shake=Ji(.038,n.shake)}}function fo(n,e,t,i){let{room:s}=n;for(let r of["x","z"]){let o=r==="x"?t:i,a=r==="x"?"z":"x";if(!o)continue;let l=uo(s[r],Ji(-s[r],e[r]+o));for(let c of s.solids){if(!c.solid&&!c.hp)continue;let u=c["r"+r]+.29;if(Zi(e[a]-c[a])>=c["r"+a]+.29||Zi(l-c[r])>=u)continue;let h=bs(c,r==="x"?l:e.x,r==="z"?l:e.z,.29);if(e.y>=h-(e.grounded&&c.solid?.21:.01))continue;if(n.rush&&!c.solid){Ii(n,c,3,e);continue}let f=c[r]-Math.sign(o)*(u+1e-5);l=o>0?Ji(e[r],f):uo(e[r],f)}e[r]=l}}function Lf(n,e){for(let t of n.room.blocks)if(t.flash=Ji(0,t.flash-e),!(n.p.y>1.12||!t.drop||If(t.x-n.p.x,t.z-n.p.z)>1.16))if(t.drop=!1,n.audio("upgrade",.52,t.loot?1.45:1.12),n.ammo=n.cap,n.reload=0,n.dash=0,!t.loot&&n.hp<100){let i=uo(24,100-n.hp);n.hp+=i,n.pop("+"+i+" HP   /   RELOADED")}else n.boost=4,n.pop("OVERTIME   /   RAPID FIRE")}var{sin:Df,cos:Nf,tan:qm,abs:ih,min:Ym}=Math,Uf=[[0,0],[-.115,.014],[.115,-.013],[-.057,-.071],[.057,.071],[0,-.086]];function Ff(n,e,t){let{room:i,p:s,boss:r,gun:o}=n,a=new Map,l=r.x-s.x,c=r.z-s.z,u=0,h=0,f;for(let[p,x]of o?Uf:[Uf[0]]){let y=s.a+p,d=qm(s.pitch+x),m=Df(y),S=-Nf(y),I=l*Nf(y)+c*Df(y),M=l*m+c*S,R=s.y-r.y+M*d,v=wa(i,s,m,S,48,0,d),g;if(e)g=Math.hypot(e.x-s.x,e.z-s.z);else if(M>.02&&ih(I)<.49+M*.012&&R<.81&&R>-.85&&(!v||M<v.range))u++,R>.28&&h++,g=M;else if(v){g=v.range;let _=v.block;a.set(_,1+(a.get(_)||0))}else{let _=(i.x+.36-s.x*Math.sign(m))/(ih(m)||1e-4),L=(i.z+.36-s.z*Math.sign(S))/(ih(S)||1e-4);g=Ym(_,L,d>0?(7.35-s.y)/d:d<0?(-.84-s.y)/d:48),f={x:s.x+m*g,z:s.z+S*g,y:s.y+.865+d*g}}n.traces.push({x:s.x+m*g,z:s.z+S*g,y:s.y+.865+d*g,color:t?15759615:o?16758592:6551039,bolt:t})}return{landed:u,crit:h>u/2,hits:a,wall:f}}var Zm={gal:{stamp:[`That includes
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
your toast?`,"Tough crowd."]},yehuda:{scan:[`State the cow\u2019s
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
is terrible here.`]},yariv:{sync:[`Same time
every morning.`,`Attendance
is optional.*`],pto:[`Adding you to
the handover.`,`You read all
614 pages?`]}};function ws(n,e,t){let i=Zm[n.data.id]?.[e];!i||n.result||n.cutIn||n.said.has(e)||e!=="refund"&&n.time<n.talkAfter||(n.said.add(e),n.banter=i[t?0:1],n.talk=1.69,n.talkAfter=n.time+3.65)}var{min:Jm,max:I1,hypot:Of}=Math,Aa=n=>n==="fill"||n==="encore",Km=n=>n==="riff"||n==="solo",sh=n=>Aa(n)||Km(n);function Bf(n){let{p:e,boss:t}=n;n.zones=[{x:e.x,z:e.z,y:n.p.grounded?n.p.y:0,r:t.beatIndex===3?1.08:.93,drum:!0}],t.label=(t.move==="encore"?"Encore":"Drum fill")+"   "+(t.beatIndex+1)+" / 4"}function zf(n){let e=n.boss;e.beatIndex=0,e.pulse=0,e.priorHP=n.hp,Aa(e.move)?(e.wind=e.delay=1.08,Bf(n)):e.wind=e.delay=.96,n.audio("kit",.54,1.28)}function kf(n){let{boss:e,p:t}=n;if(e.route=null,e.pulse=.31,Aa(e.move)){let l=n.zones[0],c=e.beatIndex===3;if(n.zones=[],l.life=l.ttl=.36,l.impact=!0,n.fx.push(l),n.burst(l,null,12,.14,c?16751679:15352575),n.audio(c?"crashkit":"kit",.99,[.91,1.06,.79,1][e.beatIndex]),n.shake=c?.064:.027,t.y<=l.y+.45&&Of(t.x-l.x,t.z-l.z)<l.r&&n.damage(c?19:12),n.result)return;if(!c){e.beatIndex++,e.wind=e.delay=e.enraged?.46:.52,Bf(n);return}if(e.move==="encore")for(let u=0;u<6;u++)n.launch(e,e.aim+(u-2.5)*.355,3,3.56);ws(n,e.move,n.hp<e.priorHP),e.recover=.72,e.cd=1.61,e.exposed=.76;return}let i=e.move==="solo",s=i?4:3,r=i?[0,-.32,.32,0]:[0,-.22,.22],o=e.enraged?.31:.37,a=l=>{e.pulse=.31,e.beatIndex=l,n.audio("riff",.78,[1,.84,1.12,.75][l]),n.launch(e,e.aim+r[l]*e.turn,"chord"+l%2,4.57,{wave:!0,y:.6,damage:15}),n.burst(e,null,4,.74,l%2?4718591:16715635)};a(0);for(let l=1;l<s;l++)n.later(o*l,()=>a(l));e.recover=(s-1)*o+.5,e.cd=e.recover+(e.enraged?.87:1.17),n.later(Jm(1.74,Of(t.x-e.x,t.z-e.z)/4.57+.27),()=>ws(n,e.move,n.hp<e.priorHP))}function Gf(n,e){return(n.wind||n.recover)&&Aa(n.move)?n.wind?n.pulse?n.beatIndex%2?5:6:4:7:n.wind?e<.3?0:1:n.pulse?n.pulse>.185?2:3:n.recover>.4?1:0}function Vf(n,e){let t=e?"#20f6ff":"#ff2475";n.lineJoin="round",n.lineCap="round",n.shadowColor=t,n.shadowBlur=21;for(let[i,s]of[[24,t],[7,"#fffadc"]]){n.beginPath();for(let r=0;r<=175;r++){let o=r/175;n.lineTo(24+o*464,118+Math.sin(o*8*Math.PI)*Math.sin(o*Math.PI)*39)}n.strokeStyle=s,n.lineWidth=i,n.stroke()}n.save(),n.translate(256,90),n.rotate(-.15),n.strokeStyle="#180919",n.fillStyle="#fff8a9",n.lineWidth=9,n.beginPath(),n.moveTo(-43,39),n.lineTo(-43,-56),n.lineTo(56,-64),n.lineTo(56,28),n.lineTo(33,28),n.lineTo(33,-34),n.lineTo(-20,-30),n.lineTo(-20,39),n.closePath(),n.stroke(),n.fill();for(let[i,s]of[[-48,40],[30,29]])n.beginPath(),n.ellipse(i,s,29,21,-.36,0,Math.PI*2),n.stroke(),n.fill();n.restore()}var{min:Ki,max:or,abs:Pi,sin:po,cos:mo,hypot:$m,atan2:D1,exp:jm,PI:Qm}=Math,ar=(n,e,t)=>or(e,Ki(t,n)),Wn=(n,e)=>$m(n,e),e0={gal:[3.9,2.3,1.28,[1,0,-1,-1,1]],elad:[4.4,2.25,1.47,[0,1,-1,0,-1]],michael:[2.5,3.6,1.03,[-1,1,1,-1]],sean:[4.8,2.8,1.58,[-1,0,1,-1]],daniel:[3.4,2.4,1.34,[1,-1,0,-1]],yehuda:[3.95,2.05,1.11,[0,1,1,-1]],tal:[4.5,2.58,1.48,[-1,1,0,1]],yaron:[4.25,3.45,1.91,[1,-1,-1,1]],yariv:[4.15,3.1,1.75,[1,0,-1,1,-1]]};function t0(n){let{p:e,boss:t}=n,[i,s,r,o]=e0[t.type],a=t.type==="michael",l=t.enraged,c=o[t.cycle%o.length],u=s*(l?1.12:1),h=or(.36,t.cd-.13),f=Ki(4.35,u*h*(Wn(e.x-t.x,e.z-t.z)>6?1.52:1.02)),p=t.reserve?4.7:i+(a&&t.cycle%2?.58:0),x=t.x-e.x,y=t.z-e.z,d=or(.1,Wn(x,y)),m=-x/d,S=-y/d,I=d<2.55,M=Pi(t.x)>n.room.x-1.5||Pi(t.z)>n.room.z-1.5,R=m*n.pvz-S*n.pvx,v=ar(R*.32,-.72,.72),g=a?v+c*.68:c*r*(l?1.15:1)-v*.37,_=ar(d-p,-f,f),L=m*_-S*g,T=S*_+m*g,E=1/0,P;for(let z=0;z<=3;z++)for(let F=0;F<(z?24:1);F++){let G=F*Qm/12,V=t.x+mo(G)*f*z/3,Z=t.z+po(G)*f*z/3;if(Pi(V)>n.room.x-.21||Pi(Z)>n.room.z-.21||Hn(n.room,t,{x:V,z:Z},.405,.02,.02))continue;let oe=Ki(n.room.x-Pi(V),n.room.z-Pi(Z)),ge=Wn(V-e.x,Z-e.z);if(ge<Ki(d,2.33)-.001)continue;let j=Wn(V-t.x-L,Z-t.z-T)*.84+Pi(ge-p)*(I?1.5:.66)+or(0,1.14-oe)**2*2.3-oe*(M?.37:.07)+(Hn(n.room,{x:V,z:Z},e,.14)?4.6:0)+(ge<2.48?(2.48-ge)*4:0);j<E&&(E=j,P={x:V,z:Z})}let A=P||t,U=Wn(A.x-t.x,A.z-t.z),B=Ki(h,or(.37,U*1.44/u));t.route={x:t.x,z:t.z,dx:A.x-t.x,dz:A.z-t.z,seconds:B,time:0,travel:U},U>.1&&(t.turn=-S*(A.x-t.x)+m*(A.z-t.z)>0?1:-1)}function Hf(n,e){let{boss:t,p:i}=n;if(t.recover>0||t.cd<=.07){t.speed=0;return}t.route||t0(n);let s=t.route;s.time+=e;let r=Ki(1,s.time/s.seconds),o=r*r*(3-2*r),a=s.x+s.dx*o,l=s.z+s.dz*o,c=a-t.x,u=l-t.z,h=Wn(c,u);if(h<1e-5||s.travel<.2){t.speed=0,t.cd>.42&&s.time>.23&&(Hn(n.room,t,i,.12)||Wn(t.x-i.x,t.z-i.z)>6.1)&&(t.route=null);return}if(Wn(a-i.x,l-i.z)<2.05&&Wn(a-i.x,l-i.z)<Wn(t.x-i.x,t.z-i.z)){t.speed=0,s.travel=0;return}let f=Ki(h,e*4.25);t.x+=c*f/h,t.z+=u*f/h,t.speed=f/e,t.stride+=f*.79;let p=c*mo(i.a)+u*po(i.a);Pi(p)>h*.23&&(t.dir=p<0?-1:1)}function Wf(n,e,t,i){let s=1-jm(-i*6);n.pvx+=(ar((n.p.x-e)/i,-3,3)-n.pvx)*s,n.pvz+=(ar((n.p.z-t)/i,-3,3)-n.pvz)*s}function Xf(n,e){let{boss:t,p:i}=n;t.rush=or(0,t.rush-e);let s=1-t.rush/.49,r=s*(2-s)*t.drive,o=ar(t.fromX+po(t.aim)*r,-n.room.x+.21,n.room.x-.21),a=ar(t.fromZ-mo(t.aim)*r,-n.room.z+.21,n.room.z-.21),l=Hn(n.room,t,{x:o,z:a},.41,.02,.02);if(l){Ii(n,l.block,3,t),t.rush=0,t.exposed=1.2,t.recover=.92,t.route=null,n.pop("CRASH!   \u2022   SHOOT NOW"),n.audio("blam",.54,.78);return}(!t.echo||t.echo[0]?.at<n.time-.042)&&(t.echo??=[],t.echo.unshift({x:t.x,z:t.z,at:n.time}),t.echo.length=Ki(4,t.echo.length)),t.x=o,t.z=a;let c=Wn(i.x-t.x,i.z-t.z);if(c<1.92||!t.rush){if(Pi((i.x-t.x)*mo(t.aim)+(i.z-t.z)*po(t.aim))<t.path.w*.5&&c<2.3&&i.y<t.y+1.32){let h=n.hp;n.damage(23),n.hp<h&&(n.knockX=po(t.aim)*9.3,n.knockZ=-mo(t.aim)*9.3,n.hitstop=.064,n.shake=.106,n.audio("blam",.75,.78),n.thump=t.turn,n.impact=.32)}else n.pop("WHIFF!   \u2022   SHOOT NOW",.7),t.exposed=.96;t.rush=0,t.anim=.56,n.burst(t,null,10),t.route=null}}var{sin:Xt,cos:Li,hypot:go,min:Ea,max:n0,PI:As,tan:i0}=Math,Ca=(n,e,t)=>n0(e,Ea(n,t)),Ra=(n,e)=>Ca(n,-e-.13,e+.13),Es=(n,e,t)=>n+(e-n)*t,qf=.865;function Yf(n,e){let t=n.boss,i=t.aim,s=(e%2?-1:1)*t.turn,r=t.x-.34*Li(i)+.17*Xt(i),o=t.z-.34*Xt(i)-.17*Li(i),a=e?s*(e===1?1.22:-1.14):0,l=Ra(t.target.x+Li(i)*a,n.room.x),c=Ra(t.target.z+Xt(i)*a,n.room.z),u=go(l-r,c-o),h=s*Ea(1.18,.27*u);t.release=.27,n.shots.push({disc:!0,x:r,y:t.y+.94,base:t.y,rise:t.target.y-t.y,z:o,sx:r,sz:o,tx:l,tz:c,age:0,trail:[],a:i,bend:h,yaw:i,bank:.66,side:s,travel:Ca(u/(t.enraged?5.65:4.85),.65,1.36)}),n.audio("orbit",.66,1.17+.1*e)}function Ia(n){let{p:e}=n,t=null,i=1/0;for(let s of n.shots){if(!s.disc||s.reflected||s.age<.135)continue;let r=s.x-e.x,o=s.z-e.z,a=r*Xt(e.a)-o*Li(e.a),l=r*Li(e.a)+o*Xt(e.a),c=e.y+qf+a*i0(e.pitch)-s.y,u=n.gun?.66:.49;a>.18&&a<i&&go(l,c*1.32)<u&&!Hn(n.room,e,s,0,e.y+qf,s.y)&&(t=s,i=a)}return t}function Pa(n,e){let t=n.boss;e.reflected=!0,e.age=0,e.sx=e.x,e.sy=e.y,e.sz=e.z,e.travel=Ca(go(t.x-e.x,t.z-e.z)/8,.27,.72),e.trail.length=0,n.hit=.16,n.hitstop=.044,n.parries++,n.burst(e,null,10,e.y,6422524),n.audio("upgrade",.5,1.55),n.pop("RETURN TO SENDER!",.55)}function s0(n,e){if(n.shield||n.rush)return Pa(n,e),n.rush&&n.perfect(),!0;if(n.protection)return!1;let t=Xt(e.yaw),i=-Li(e.yaw);return n.damage(19),n.audio("blam",.85,.64),n.audio("crash",.58,.87),n.knockX=t*8.9,n.knockZ=i*8.9,n.hitstop=.073,n.impact=.45,n.thump=e.side,n.shake=.12,n.pop("YOU GOT FLATTENED",.87),n.burst(e,null,19,e.y,10415871),!1}function Zf(n,e,t){let i=n.boss,s=n.p,r=e.x,o=e.z,a=e.y;e.age+=t;let l=e.age/e.travel;if((!e.trail.length||e.age-e.trail[0].age>=.017)&&(e.trail.unshift({x:r,y:e.y,z:o,age:e.age}),e.trail.length>10&&e.trail.pop()),e.reflected){let u=Ea(1,l),h=Xt(u*As)*e.side*.4;if(e.x=Es(e.sx,i.x,u)+Li(e.a)*h,e.z=Es(e.sz,i.z,u)+Xt(e.a)*h,e.y=Es(e.sy,1.1+i.y,u)+Xt(u*As)*.44,u>=1)return n.hurt(86,!0),n.burst(i,null,17,1.15,16768830),n.audio("blam",.82,1.24),n.shake=.052,n.hitstop=.057,n.result||(ws(n,"refund",!0),i.exposed=.8,n.pop("FACT CHECKED!   \u221286",.83)),!1}else{let u=Ea(1,l),h=Ca((l-1)/1.25,0,1),f=e.bend*(Xt(As*u)-1.48*Xt(As*h)),p=Xt(As*h)*1.1*(1-h);if(e.x=Ra(Es(Es(e.sx,e.tx,u),i.x,h*h)+Li(e.a)*f+Xt(e.a)*p,n.room.x),e.z=Ra(Es(Es(e.sz,e.tz,u),i.z,h*h)+Xt(e.a)*f-Li(e.a)*p,n.room.z),e.y=e.base+e.rise*u*(1-h)+.94+.18*Xt(As*u)+.33*Xt(As*h),h===1)return!1}let c=Hn(n.room,{x:r,z:o},e,.19,a,e.y);if(c&&(Ii(n,c.block,3,e),!e.reflected||c.block.solid))return!1;if(go(e.x-r,e.z-o)>1e-4&&(e.yaw=Math.atan2(e.x-r,o-e.z)),e.bank=.62+.19*Xt(e.age*8)+.06*Xt(e.age*23),!e.reflected){let u=go(s.x-e.x,s.z-e.z);if(!e.near&&u<1.55&&(e.near=!0,n.audio("orbit",.46,1.78)),u<.59&&s.y<e.y+.1&&s.y+1.77>e.y)return s0(n,e)}return!0}var{sin:lr,cos:rh,hypot:oh,abs:Jf,min:r0,max:k1,PI:o0}=Math;function La(n){let{p:e,room:t}=n,i,s=1/0;for(let r of n.shots){if(!(r.ball||r.hatch)||r.back||r.age<.11)continue;let o=r.x-e.x,a=r.z-e.z,l=o*lr(e.a)-a*rh(e.a);if(l<.15||l>=s)continue;let c=o*rh(e.a)+a*lr(e.a),u=e.y+.865+Math.tan(e.pitch)*l-r.y;oh(c,u*.74)>(n.gun?.65:.41)||Hn(t,e,r,0,e.y+.865,r.y)||(s=l,i=r)}return i}function ah(n,e){e.back=!0,e.hatch=0,e.age=0,e.bounce=0,n.burst(e,null,8,e.y,4259839),n.audio("ping",.64,1.4),n.parries++,n.hit=.13,n.hitstop=.032,n.pop(e.ball?"RETURN SERVE!":"CANCEL SUBSCRIPTION!",.57)}function a0(n,e,t,i){if(n.result||n.cutIn)return!n.result;if(e.disc)return Zf(n,e,t);let{room:s,p:r,boss:o}=n;e.age+=t;let a={x:e.x,z:e.z,y:e.y},l=(e.base||0)+(e.lift||0)*r0(1,e.age/(e.travel||1));if(e.back||(e.y+=l-(e.lastY??e.base??0)),e.lastY=l,e.back){let h=oh(o.x-e.x,o.z-e.z);if(h<.44)return n.burst(e,null,12,1.02,5434623),n.hurt(e.ball?54:38,!0),n.audio("blam",.49,1.34),n.shake=.041,o.exposed=.48,!1;e.vx=(o.x-e.x)*9/h,e.vz=(o.z-e.z)*9/h,e.y+=t*(o.y+1.16-e.y)*6}else if(e.ball)e.y=l+.28+.68*Jf(lr(e.age*5.1+1.1));else if(e.hatch)e.y=l+.75+.22*lr(o0*e.age/e.hatch);else if(e.gold)e.y=l+.71+.18*lr(e.age*6+e.phase);else if(e.swing){let h=e.age*.75;e.vx=lr(e.bearing+h*e.swing)*e.speed,e.vz=-rh(e.bearing+h*e.swing)*e.speed}e.x+=e.vx*t,e.z+=e.vz*t;let c=Hn(s,a,e,e.wave?.34:.08,a.y,e.y);if(c&&(Ii(n,c.block,e.wave||e.back?3:1,e),!e.back||c.block.solid))return!1;for(let h of["x","z"]){let f=s[h]+.29;if(!(Jf(e[h])<=f))if(e.bounce>0)e.bounce--,e["v"+h]*=-1,e[h]=Math.sign(e[h])*f,n.audio(e.ball?"ping":"pew",.12,1.36),n.burst(e,null,3,e.y,16771918);else return e.tracer&&n.burst(e,null,4,e.y,16757018),!1}if(e.hatch&&e.age>e.hatch)return i.push(e),n.burst(e,null,5,e.y,16762694),!1;let u=oh(e.x-r.x,e.z-r.z);return!e.back&&e.y+.145>r.y&&e.y<r.y+1.79&&u<(e.wave?.61:.34)?n.rush&&(e.ball||e.hatch)?(ah(n,e),n.perfect(),!0):(n.damage(e.damage,e.freeze,{x:e.x-e.vx*.32,z:e.z-e.vz*.32}),!1):e.age<4.8&&!n.result}function Kf(n,e){let t=[];if(n.shots=n.shots.filter(i=>a0(n,i,e,t)),n.result){n.shots=[];return}for(let i of t){let s=Math.atan2(n.p.x-i.x,i.z-n.p.z);n.audio("chirp",.16,1.4),n.launch(i,s,"gag0",3.36)}}var{min:$i,max:Et,abs:Da,PI:xo,sin:Dn,cos:Nn,hypot:lh,floor:j1,atan2:Na,round:l0,random:Rs}=Math,Ln=(n,e)=>Na(e.x-n.x,n.z-e.z),ch=n=>Na(Dn(n),Nn(n)),Xn=(n,e)=>lh(n.x-e.x,n.z-e.z),Cs=(n,e,t)=>Et(e,$i(t,n)),Di=(n,e,t)=>({x:n.x+Dn(e)*t,z:n.z-Nn(e)*t});function hh(n,e){if((e.y||0)>(n.y||0)+(n.id==="stamp"?5:n.id==="scan"||n.id==="cross"?1.23:.48))return!1;if(n.r)return Xn(n,e)<n.r;let t=e.x-n.x,i=e.z-n.z;return Da(t*Nn(n.a)+i*Dn(n.a))<n.w*.5&&Da(t*Dn(n.a)-i*Nn(n.a))<n.d*.5}var Ua=class{constructor(e,t){let i=Ms[e],s=880+e*62;if(!i)throw Error("Unknown arena");Object.assign(this,{level:e,events:t,data:i,room:Pf(i.id),focus:0,boost:0,perfects:0,stinger:0,enemyBearing:0,bolt:0,hitScore:0,press:0,streak:0,streakTime:0,bestStreak:0,crit:0,said:new Set,talk:0,talkAfter:0,pvx:0,pvz:0,knockX:0,knockZ:0,hitstop:0,impact:0,thump:1,denied:0,time:0,cutIn:!1,hp:100,shield:0,protection:0,ouch:0,roll:0,shake:0,bob:0,walk:0,recoil:0,stuck:0,rush:0,dash:0,charge:0,parries:0,gun:0,cap:24,ammo:24,fire:0,reload:0,shotAt:-10,swapAt:-10,rounds:0,hit:0,jumpBuffer:0,grace:0,land:0,high:0,padLock:0,fx:[],shots:[],zones:[],queued:[],traces:[],popTime:0,p:{x:0,y:0,vy:0,grounded:!0,z:3.38,a:0,pitch:0},boss:{type:i.id,x:0,y:0,z:-.48,hp:s,max:s,stride:0,speed:0,anim:0,hit:0,dir:1,cd:1.65,cycle:0,wind:0,rush:0,recover:0,enraged:!1,turn:1,route:null,flinch:0,flinchLock:0,exposed:0,strike:0,change:0,reserve:!1,muzzle:0,release:0,pulse:0,week:1,move:""}})}audio(...e){this.events.play(...e)}later(e,t){this.queued.push({t:e,fn:t})}pop(e,t=.9){this.banner=e,this.popTime=t}burst(e,t,i=8,s=.82,r=16777215){for(let o=0;o<i;o++){let a=Rs()*xo*2,l=.5+Rs()*1.5,c=(t?.54:.17)+Rs()*.2;this.fx.push({x:e.x,y:s,z:e.z,vx:Dn(a)*l,vz:Nn(a)*l,vy:Rs()*2.7-.4,icon:t,size:t?.27:.14,color:r,life:c,ttl:c})}}word(e,t,i=.77){let s=Ln(this.p,e),r=.47;this.fx.push({...Di(e,s+xo*.5,(this.rounds%2?1:-1)*.52),y:1.19+(e.y||0),vy:.76,word:t,size:i,ttl:r,life:r})}finish(e){this.talk=0,this.cutIn=!1,this.result=e?"win":"lose",this.endTime=this.time,this.slow=e?1.04:.63,this.queued=[],this.shots=[],this.zones=[],this.boss.wind=0,this.popTime=0,this.audio(e?"blam":"hurt",1,.8),e?(this.burst(this.boss,this.data.icon,22,this.boss.y+1.03),this.burst(this.boss,null,28),this.hitstop=.064,this.shake=.073):this.ouch=.6}hurt(e,t=!1){if(this.result)return;let i=this.boss;i.hp=Et(0,i.hp-e),i.hit=.089,this.hit=.105,this.streak++,this.streakTime=1.37,this.bestStreak=Et(this.bestStreak,this.streak),!i.flinchLock&&(this.streak===1||t||e>=25||this.streak%4===0)&&(i.flinch=e>=30?.215:.123,i.flinchLock=.46),t&&(this.crit=.17),t||e>=30?(this.audio("clink",.24,t?1.58:1.08),this.shake=Et(this.shake,.04),this.hitstop=Et(this.hitstop,t?.031:.024)):this.rounds%2&&this.audio("clink",.12,1.17);let s=Ln(i,this.p),r=Di(i,s,.25),o=Cs(this.p.y+.865+Math.tan(this.p.pitch)*Xn(this.p,i),i.y+.37,i.y+1.5);if(this.fx.push({...r,y:o,life:.154,ttl:.154,star:!0,size:e>25?.74:.38,crit:t}),(this.gun||t||this.rounds%3===1||e>24)&&this.word(i,t?"\u2212"+e+"!":"\u2212"+e,e>=30?.94:.76),this.burst({x:i.x+.26*(Rs()-.5),z:i.z},null,3,i.y+.65+.48*Rs()),!i.hp)return this.finish(!0);!i.enraged&&i.hp<=i.max*.5&&(i.enraged=!0,i.takeOff=!0,this.talk=0,this.cutIn=!0,this.popTime=0,this.audio("upgrade",.56,.85),this.burst(i,this.data.icon,7))}continueFight(){!this.cutIn||this.result||(this.cutIn=!1,this.press=this.jumpBuffer=0,this.protection=Et(.54,this.protection))}perfect(){this.focus||this.result||(this.perfects++,this.focus=.49,this.dash=.43,this.hitstop=.047,this.ammo=this.cap,this.reload=0,this.boss.exposed=Et(this.boss.exposed,1.02),this.audio("parry",.48),this.pop("PERFECT!   \u2022   FIRE NOW",.95))}damage(e,t=!1,i=this.boss){if(!(this.protection>0||this.result)){if(this.shield||this.rush){this.parries++,this.pop("COUNTER!  +45 DAMAGE"),this.protection=.35,this.hurt(45,!0),this.rush?this.perfect():this.audio("upgrade",.48,1.7);return}this.enemyBearing=Ln(this.p,i),this.stinger=.49,this.hitScore=e,this.hitstop=.032,this.knockX=-Dn(this.enemyBearing)*2.34,this.knockZ=Nn(this.enemyBearing)*2.34,this.streak=0,this.ouch=.29,this.shake=.061,this.audio("hurt"),this.hp=Et(0,this.hp-e),this.protection=.62,t&&(this.stuck=.77,this.pop("DETAINED  \u2022  KEEP FIRING")),this.hp||this.finish(!1)}}ability(){if(this.result||this.shield||this.cutIn)return;if(this.charge<10){this.pop("Keep shooting to charge your shield");return}this.charge=0,this.shield=2.25,this.stuck=0,this.audio("upgrade",.52,1.3);let e=this.shots.filter(t=>!t.disc&&!t.back);this.shots=this.shots.filter(t=>t.disc||t.back);for(let t of e)this.burst(t,null,3,t.y);if(e.length&&this.hurt($i(65,e.length*12),!0),!this.result){this.pop("REPLY ALL  \u2022  SHIELD UP");for(let t of this.shots)t.disc&&!t.reflected&&Pa(this,t)}}refill(){!this.result&&!this.cutIn&&!this.reload&&this.ammo<this.cap&&(this.reload=1.04,this.audio("rack",.78,1.07))}swap(){this.result||this.cutIn||(this.swapAt=this.time,this.gun=1-this.gun,this.fire=Et(this.fire,.19),this.audio("toast",.48,1.3),this.pop(this.gun?"PANINI  \u2022  GET CLOSE":"CC-9000  \u2022  FULL AUTO"))}onTarget(){let{p:e,boss:t}=this,i=Xn(e,t),s=e.y-t.y+Math.tan(e.pitch)*i,r=Ts(this);return r&&r.range<i?!1:Da(ch(Ln(e,t)-e.a))<Na(this.gun?.79:.49,i)+.012&&s<.81&&s>-.85}trigger(){this.result||this.cutIn||(this.introTime=0,this.press=.145,this.shoot())}shoot(){if(this.reload||this.fire||this.result||this.cutIn||this.hitstop)return;let{p:e,boss:t,gun:i}=this,s=Xn(e,t),r=Ia(this),o=La(this),a=i?3:1;if(this.ammo<a)return this.refill();this.press=0,this.ammo-=a,this.rounds++,this.shotAt=this.time;let l=this.streak%8===7;l&&(this.bolt=.276,this.audio("blam",.47,1.49)),this.recoil=1,this.shake=i?.045:.014,this.fire=(i?.445:.129)*(this.boost?.63:1);let{landed:c,crit:u,hits:h,wall:f}=Ff(this,r||o,l);this.audio(i?"toast":"pew",i?.7:.39,.98+Rs()*.075);for(let[p,x]of h){let y=p.solid?{...Di(e,e.a,Et(0,(Ts(this)?.range??1)-.04)),y:e.y+.865+Math.tan(e.pitch)*(Ts(this)?.range??1)}:Di(p,Ln(p,e),p.r+.13);if(Ii(this,p,l?3:x,y),this.result)return}if(r)Pa(this,r);else if(o)ah(this,o);else if(c){let p=i?c*(s<3.05?8:s<4.6?6:5):9;t.exposed?p*=1.65:t.recover>.05&&(p*=1.32),p*=this.high?2:e.grounded?1:1.5;let x=l0(p*(u?1.4:1))+(l?24:0);this.hurt(x,u||l),!this.result&&!this.cutIn&&(this.streak%8===7&&this.audio("clink",.38,1.72),l&&(this.burst(t,null,13,t.y+1.2,16283903),this.shake=.069,this.hitstop=.047,this.pop("8 HITS   \u2022   POWER SHOT",.6))),!this.shield&&this.charge<10&&(this.charge=$i(10,this.charge+a*.5),this.charge===10&&this.audio("upgrade",.28,1.4))}!c&&!r&&!o&&(this.streak=0),f&&!c&&this.burst(f,null,3,f.y,i?16747048:4386559),this.ammo<a&&this.refill()}windup(){let{p:e,boss:t,data:i}=this,s=Ln(t,e),r=t.cycle++,o=t.enraged,a=i.moves[r%4];if(this.talk=0,t.delegate=null,t.route=null,t.reserve?a=r%2?"sweep":"burst":i.id==="gal"&&r%8===5&&(a="soda"),i.id==="yariv"&&(a==="handover"||o&&r%2===0)){let u=Ms[(r+(o?2:0))%8];a=u.moves[0],t.delegate=u.id,this.pop(u.id.toUpperCase()+"  \u2022  DELEGATED",1.18)}if(t.move=a,t.label=_f[a],t.wind=t.delay=(o?.87:1.12)+(this.level===0?.19:0),t.reserve&&(t.wind=t.delay=o?.78:1.01),t.aim=s,t.target={x:e.x,z:e.z,y:li(this.room,e.x,e.z,.29,e.y+.02)},t.speed=0,t.echo=null,t.strike=0,sh(a)){zf(this);return}let l=(u,h,f)=>this.zones.push({y:t.target.y,x:Cs(u,-this.room.x,this.room.x),z:Cs(h,-this.room.z,this.room.z),r:f,id:a}),c=(u,h,f=0)=>this.zones.push({y:t.target.y,x:e.x+Nn(u)*f,z:e.z+Dn(u)*f,w:h,d:43,a:u,id:a});switch(a){case"stamp":case"sync":case"hatch":case"pto":if(l(e.x,e.z,a==="stamp"?1.86:1.5),o||a!=="stamp")for(let u of[-1,1]){let h=Di(e,s+(a==="pto"?1.57:.71)*u,2.52);l(h.x,h.z,1.04)}break;case"scan":case"carpet":case"clinch":case"upgrade":case"smash":c(s,a==="carpet"?2.52:1.53);break;case"cross":c(s,1.24),c(s+1.57,1.24);break}this.audio("rack",.43,o?1.56:1.34),this.audio("warn",.1,o?1.2:1)}launch(e,t,i,s=3.55,r={}){let o=e.y??this.boss.y,a=this.boss.target,l=a?Xn(a,e):0;s*=Cs(1+(l-5)*.103,1,2.42),this.shots.push({x:e.x,z:e.z,icon:i,vx:Dn(t)*s,vz:-Nn(t)*s,age:0,damage:13,bounce:0,...r,y:o+(r.y??.78),base:o,lift:(a?.y??0)-o,travel:Et(.125,l/s)})}attack(){let{p:e,boss:t,zones:i}=this,s=t.move,r=t.aim,o=t.enraged;if(sh(s)){kf(this);return}let a=this.hp,l=i.length?.14:$i(1.42,Xn(t,t.target)/3.65+.14);t.reserve&&(l=.78),["clinch","smash","upgrade"].includes(s)&&(l=.51),this.later(l,()=>ws(this,s,this.hp<a)),t.anim=.77,t.strike=.23,t.recover=.61,t.cd=(o?1.52:1.87)-this.level*.022,t.route=null;let c=(f,p,x=.29,y=3.6,d={},m=0)=>{for(let S=0;S<f;S++)this.launch(t,r+m+(S-(f-1)/2)*x,p,y,d)},u=(f,p,x)=>{x(0);for(let y=1;y<f;y++)this.later(p*y,()=>x(y))},h=!t.perch&&["clinch","upgrade","smash"].includes(s);if(h)t.path=i[0],t.rush=.49,t.drive=Xn(t.target,t)+.72,t.fromX=t.x,t.fromZ=t.z,t.recover=.98,t.cd=2.01;else if(i.length){for(let f of i)f.life=f.ttl=s==="stamp"?.8:.44,f.impact=!0,this.fx.push(f),f.r&&this.burst(f,this.data.icon,8,.24);if(i.some(f=>hh(f,e))){let f=this.hp;this.damage(s==="stamp"?22:20,["scan","cross"].includes(s)),s==="stamp"&&this.hp<f&&(this.denied=.57,this.hitstop=.05)}if(this.result)return}switch(this.zones=[],s==="stamp"?this.audio("royal",.94,.97):i.length?this.audio("blam",.62,h?.87:1.22):!t.reserve&&!["ruler","discs","return"].includes(s)&&this.audio("toast",.57,1.22),s){case"stamp":o&&c(2,"gag3",.95,2.96);break;case"saucers":for(let f of o?[-2,-1,0,1,2]:[-1,0,1])this.launch(t,r+f*.54,"gag3",3.41,{swing:-.64*f,bearing:r+f*.54,speed:3.41});break;case"soda":u(5,.14,f=>c(1,4,0,3.91,{},(f-2)*t.turn*.17));break;case"ruler":case"discs":case"return":{let f=s==="return"?3:s==="discs"||o?2:1;t.recover=.62+(f-1)*.32,t.cd+=.28*(f-1),u(f,.34,p=>Yf(this,p));break}case"burst":case"sweep":{let f=s==="burst"?3:5;t.recover=f*.135+.38,t.cd+=.19;let p=Di(Di(t,r,.17),r-xo/2,.54);u(f,.135,x=>{let y=Di(t.target,r+xo/2,(x-(f-1)*.5)*(s==="burst"?.16:.62)*t.turn);t.muzzle=.078,this.launch(p,Ln(p,y),null,8.9,{tracer:!0,y:1.02,damage:12}),this.audio("pew",.27,1.33+.06*(x%2))});break}case"bread":c(3,"gag5",.53,3.4),this.later(.32,()=>{t.strike=.21,c(o?4:2,11,.48,4.15),this.audio("blam",.41,1.25)});break;case"combo":t.recover=1.17,u(3,.32,f=>{t.strike=.22,this.audio("blam",.3,.95+.21*f);let p=Di(t,r+xo*.5,f%2?.4:-.4);this.launch(p,Ln(p,t.target),11,4.16+f*.62,{damage:f===2?21:12})});break;case"hatch":for(let f of i)this.later(.41,()=>{this.audio("chirp",.15,1.4),this.launch(f,Ln(f,e),"gag0",2.87)});this.launch(t,r,2,2.86,{hatch:.93});break;case"eggs":case"prompt":c(5,2,.39,3.26,{hatch:s==="eggs"?1.07:.78}),this.audio("chirp",.33,1.22);break;case"scan":case"cross":this.audio("scan",.37),o&&this.later(.22,()=>c(3,5,.69,3.38,{freeze:!0}));break;case"steak":case"audit":t.recover=.99,u(3,.26,f=>{this.audio("scan",.22,1+.18*f),t.strike=.22,c(3,f===2?"gag6":5,.48,3.94,{freeze:!0},.17*f*t.turn)});break;case"carpet":this.audio("bottle",.83),c(2,"gag4",1.19,3.27);break;case"fizz":this.audio("bottle",1.02,1.08),t.recover=1.16,u(6,.127,f=>{t.strike=.24,this.audio("bottle",.38,1.74-f*.12),c(2,9,.82,4.6-f*.12,{gold:!0,phase:f},t.turn*(f-2.5)*.207)});break;case"serve":case"rally":{let f=s==="serve"?2:3;t.recover=.42*f+.24,u(f,.375,p=>{t.strike=.265,this.audio("ping",.54,1+p*.12),c(p===0?1:3,"ball",.6,4.94,{bounce:2,ball:!0},p?.21*t.turn:0)});break}case"sync":c(5,"meeting",.54,3.75,{bounce:1}),this.audio("call");break;case"pto":u(3,.31,f=>c(5,8,.33,3.9,{},.23*f));break}}think(e){let t=this.boss;if(t.takeOff&&(t.takeOff=!1,Ta(this,!0)),!t.perch&&!t.flight&&!t.wind&&!t.rush&&!t.change&&!t.recover&&!this.queued.length&&Xn(this.p,t)>11.75&&Ta(this,!1),t.flight){Ef(this,e);return}if(!(t.perch&&t.move&&!t.wind&&!t.recover&&t.cd<.54&&!this.queued.length&&(t.perch=!1,Ta(this,!1),t.flight))){if(t.wind>0){t.wind=Et(0,t.wind-e),t.wind||this.attack();return}if(t.rush>0){Xf(this,e);return}if(t.change>0){let i=t.change;t.change=Et(0,t.change-e),i>.49&&t.change<=.49&&(t.reserve=!t.reserve,t.week++,this.burst(t,null,21,.88,t.reserve?15986061:5308415),this.audio("rack",.92,t.reserve?.83:1.25),this.pop(t.reserve?"MILUIM  \u2022  CAMERA OFF, M16 ON":"BACK IN OFFICE  \u2022  847 UNREAD",1.15));return}if(t.type==="gal"&&t.cycle&&t.cycle%2===0&&t.switched!==t.cycle&&!t.recover){t.switched=t.cycle,t.change=1.26,t.cd=.54,t.speed=0,t.anim=0,t.route=null,this.talk=0,this.audio("call"),this.pop(t.reserve?"YARIV  \u2022  CAN YOU COVER?":"INCOMING CALL  \u2022  MILUIM",.72);return}if(t.cd-=e,t.cd<=0){this.windup();return}t.perch||Hf(this,e)}}projectiles(e){Kf(this,e)}step(e,t){let{p:i,boss:s}=this;if(this.cutIn)return;if(t.doJump&&(this.result||(this.jumpBuffer=.16),t.doJump=!1),this.introTime)if(t.mx||t.my||t.fire||t.x||t.y||t.turn||t.doDash||this.jumpBuffer||this.rounds)this.introTime=0;else{this.introTime=Et(0,this.introTime-e);return}if(this.hitstop>0){this.hitstop=Et(0,this.hitstop-e);return}this.focus&&!this.result&&(this.focus=Et(0,this.focus-e),e*=.35+.65*(1-this.focus/.49)**2),this.time+=e,this.streakTime=Et(0,this.streakTime-e),this.streakTime||(this.streak=0);for(let h of["protection","dash","fire","shield","stuck","ouch","popTime","hit","rush","impact","denied","talk","boost","crit","bolt","stinger","press"])this[h]=Et(0,this[h]-e);for(let h of["anim","recover","hit","exposed","muzzle","release","pulse","strike","flinch","flinchLock"])s[h]=Et(0,s[h]-e);if(this.recoil*=Math.exp(-e*16),this.shake*=Math.exp(-e*11),this.fx=this.fx.filter(h=>(h.ttl-=e,h.vy!==void 0&&(h.y+=h.vy*e,h.x+=(h.vx||0)*e,h.z+=(h.vz||0)*e,h.word||(h.vy-=e*5)),h.ttl>0)),this.result){s.flight&&(s.y=Et(li(this.room,s.x,s.z,0,s.y),s.y-7.5*e)),this.result==="win"&&!this.landed&&this.slow<=.495&&(this.landed=!0,this.burst(s,null,19,s.y+.23),this.audio("blam",.49,.69),this.shake=.048),(this.slow-=e)<=0&&!this.done&&(this.done=!0,this.events.finish(this.result==="win"));return}this.reload&&(this.reload=Et(0,this.reload-e),this.reload||(this.ammo=this.cap));let r=Cs(t.x,-1,1),o=Cs(t.y,-1,1),a=i.x,l=i.z;i.a+=(t.mx||0)+e*(t.turn||0)*2.5,i.pitch=Cs(i.pitch-(t.my||0),-1.27,1.17),wf(this,e),t.mx=t.my=0,t.doDash&&!this.dash&&(this.dash=1.12,this.rush=.235,this.stuck=0,this.audio("dash"),this.dir=i.a+Na(r||(o?0:1),o)),t.doDash=!1,this.walk+=($i(1,lh(r,o))-this.walk)*$i(1,e*11),this.bob+=e*7.65*this.walk,this.roll+=(-.029*r-this.roll)*e*10;let c=e*(this.stuck?.85:i.grounded?4.64:5.22)/Et(1,lh(r,o));this.rush?fo(this,i,e*(9.9+9.35*this.rush/.235)*Dn(this.dir),-e*(9.9+9.35*this.rush/.235)*Nn(this.dir)):fo(this,i,(Nn(i.a)*r+Dn(i.a)*o)*c,(Dn(i.a)*r-Nn(i.a)*o)*c),fo(this,i,e*this.knockX,e*this.knockZ),this.knockX*=Math.exp(-e*9),this.knockZ*=Math.exp(-e*9);let u=1.78-Xn(i,s);if(u>0&&Da(i.y-s.y)<1.55){let h=Ln(s,i),f=$i(u,e*7.6);fo(this,i,Dn(h)*f,-Nn(h)*f),Xn(i,s)<$i(1.775,Xn({x:a,z:l},s))&&(i.x=a,i.z=l)}this.result||this.cutIn||(Af(this,e),Lf(this,e),Wf(this,a,l,e),this.queued=this.queued.filter(h=>(h.t-=e)<=0?(h.fn(),!1):!0),this.think(e),!(this.result||this.cutIn||this.hitstop)&&((t.fire||this.press)&&this.shoot(),!this.result&&!this.cutIn&&!this.hitstop&&this.projectiles(e)))}};var{sin:uh,cos:c0,PI:ji,min:$f,max:h0,hypot:eS}=Math;function jf(n,e,t){let i=e.getContext("2d"),{p:s,room:r,boss:o}=n,a=81/h0(r.w,r.h);i.clearRect(0,0,256,256),i.save(),i.translate(128,128),i.beginPath(),i.arc(0,0,120,0,ji*2),i.fillStyle="#050b20c7",i.fill(),i.strokeStyle="#95cedbc2",i.lineWidth=3,i.stroke(),i.clip(),i.rotate(-s.a),i.scale(a,a),i.strokeStyle="#ddddee",i.lineWidth=2/a,i.fillStyle="#111735c9",i.fillRect(-r.w,-r.h,2*r.w,2*r.h),i.strokeRect(-r.w,-r.h,2*r.w,2*r.h),i.beginPath(),i.rect(-r.w,-r.h,2*r.w,2*r.h),i.clip();for(let l of r.terrain)i.fillStyle=l.style==="post"?"#bbcbdd":l.style==="ramp"?"#87accd":"#5c668d",i.fillRect(l.x-l.rx,l.z-l.rz,2*l.rx,2*l.rz);for(let l of[...r.pads,...r.prizes])l.wait||(i.fillStyle=l.wait===void 0?"#5cffff":"#ffca3a",i.beginPath(),i.arc(l.x,l.z,5.25/a,0,2*ji),i.fill());i.beginPath(),i.moveTo(s.x,s.z),i.arc(s.x,s.z,22,-ji/2+s.a-t,-ji/2+s.a+t),i.closePath(),i.fillStyle="#4dfcff35",i.fill(),i.fillStyle="rgba(255,42,70,"+(.37+.15*uh(14*n.time))+")";for(let l of n.zones)i.save(),i.translate(l.x,l.z),l.r?(i.beginPath(),i.arc(0,0,l.r,0,ji*2),i.fill()):(i.rotate(l.a),i.fillRect(-l.w/2,-l.d/2,l.w,l.d)),i.restore();for(let l of r.blocks)l.hp?(i.fillStyle="#adc2d3",i.fillRect(l.x-l.r,l.z-l.r,2*l.r,2*l.r)):l.drop&&(i.fillStyle=l.loot?"#51fbff":"#67ff80",i.fillRect(l.x-.21,l.z-.56,.42,1.12),i.fillRect(l.x-.56,l.z-.21,1.12,.42));for(let l of n.shots)i.fillStyle=l.back||l.reflected?"#67fff5":"#ffb330",i.beginPath(),i.arc(l.x,l.z,(l.disc?7:4.7)/a,0,2*ji),i.fill();o.hp&&(i.save(),i.translate(o.x,o.z),i.rotate(s.a+ji/4),i.fillStyle="#fa173e",i.strokeStyle="#ffe398",i.lineWidth=2/a,i.fillRect(-.7,-.7,1.4,1.4),i.strokeRect(-.7,-.7,1.4,1.4),i.restore()),i.translate(s.x,s.z),i.rotate(s.a),i.fillStyle="#80ffff",i.strokeStyle="#061226",i.lineWidth=3/a,i.beginPath(),i.moveTo(0,-1.07),i.lineTo(.81,.92),i.lineTo(0,.63),i.lineTo(-.81,.92),i.closePath(),i.stroke(),i.fill(),i.restore()}function Qf(n,e){if(e.hidden=!n.rush&&!n.focus&&!n.result,e.hidden)return;let t=e.getContext("2d"),i=n.result==="win",s=i?$f(1,n.slow*2):n.focus?n.focus/.49:uh(n.rush/.235*ji);if(t.clearRect(0,0,960,540),s<=0)return;t.save(),t.translate(480,270);let r=t.createRadialGradient(0,0,64,0,0,520);r.addColorStop(.28,"#00000000"),r.addColorStop(1,i?"#fa800e88":"#00bbde6c"),t.globalAlpha=s,t.fillStyle=r,t.fillRect(-480,-270,960,540);for(let o=0;o<43;o++){t.rotate(2.4);let a=(o*.727+n.time*3.1)%1,l=(.56+a*.5)*$f(480/(.001+Math.abs(c0((o+1)*2.4))),270/(.001+Math.abs(uh((o+1)*2.4))));t.globalAlpha=s*(.71-.51*a),t.fillStyle=o%3?"#fffadd":i?"#ffe247":"#44ffff",t.beginPath(),t.moveTo(l,0),t.lineTo(l+270,2+o%7),t.lineTo(l+320,-1-o%4),t.closePath(),t.fill()}t.restore()}function ed(n,e,t){if(t.hidden=!n.denied,n.denied){let a=n.denied/.57;t.style.transform="translate(-50%,-50%) rotate(-13deg) scale("+(.9+.5*a**8)+")",t.style.opacity=Math.min(.95,3*a)}if(e.hidden=!n.impact&&!n.stinger,e.hidden)return;let i=e.getContext("2d"),s=n.impact/.45,r=1-s;if(i.clearRect(0,0,1280,720),n.stinger){let a=n.stinger/.49,l=n.enemyBearing-n.p.a;i.save(),i.translate(640,360),i.rotate(l-1.571),i.globalAlpha=Math.min(1,a*2.7);let c=95+24*a;i.beginPath(),i.arc(0,0,c,-.56,.56),i.lineTo(c+14,0),i.closePath(),i.fillStyle="#e70b36",i.strokeStyle="#480c24",i.lineWidth=4,i.stroke(),i.fill(),i.beginPath(),i.arc(0,0,c-9,-.36,.36),i.strokeStyle="#ff6553",i.lineWidth=4,i.stroke(),i.restore(),i.save(),i.globalAlpha=Math.min(1,2.4*a),i.textAlign="center",i.lineWidth=6,i.strokeStyle="#36061b",i.fillStyle="#ff675f",i.font="italic 38px Impactful";let u=552,h=440+36*(1-a);i.strokeText("\u2212"+n.hitScore,u,h),i.fillText("\u2212"+n.hitScore,u,h),i.restore()}if(!n.impact)return;i.save(),i.translate(640+n.thump*164,353);let o=i.createRadialGradient(0,0,10,0,0,565);o.addColorStop(0,"#fffef5"),o.addColorStop(.6,"#fee08c"),o.addColorStop(1,"#ff5f00"),i.fillStyle=o,i.globalAlpha=.5*s**9,i.fillRect(-840,-520,1680,1040);for(let a=0;a<33;a++){let l=a*2.4,c=170+Math.sin(9*a)*106+r*296;i.save(),i.rotate(l),i.globalAlpha=s*.92,i.fillStyle=a%3?"#fcf5bf":"#53f5ff",i.beginPath(),i.moveTo(c,0),i.lineTo(c+69,-13),i.lineTo(c+35,-3),i.lineTo(c+410,14),i.closePath(),i.fill(),i.restore()}for(let a=0;a<8;a++){i.save(),i.rotate(a*.79),i.globalAlpha=s**.9,i.strokeStyle="#fff6c9",i.lineWidth=2.6,i.beginPath(),i.moveTo(46,0);for(let l=1;l<8;l++){let c=49+l*69,u=Math.sin(l*4+a)*31;i.lineTo(c,u),l%2===1&&(i.lineTo(c+17,u+40),i.lineTo(c+66,u+53),i.moveTo(c,u))}i.stroke(),i.restore()}i.restore()}var Pd=0,Xh=1,Ld=2;var Yo=1,Dd=2,Hr=3,cs=0,xn=1,$t=2,Gs=0,Wr=1,It=2,qh=3,Yh=4,Nd=5;var Vs=100,Ud=101,Fd=102,Od=103,Bd=104,zd=200,kd=201,Gd=202,Vd=203,Zh=204,Jh=205,Hd=206,Wd=207,Xd=208,qd=209,Yd=210,Zd=211,Jd=212,Kd=213,$d=214,dl=0,pl=1,ml=2,Rr=3,gl=4,xl=5,_l=6,yl=7,Zo=0,jd=1,Qd=2,Si=0,Kh=1,$h=2,jh=3,Qh=4,eu=5,tu=6,nu=7;var iu=300,Gi=301,hs=302,Jo=303,Ko=304,Us=1e3,ui=1001,vl=1002,bt=1003,Hl=1004;var su=1005;var Kt=1006,ep=1007;var Vi=1008;var Sn=1009,ru=1010,ou=1011,Xr=1012,Wl=1013,$n=1014,Mn=1015,jn=1016,Xl=1017,ql=1018,Hs=1020,au=35902,lu=35899,cu=1021,hu=1022,Qn=1023,di=1026,Mi=1027,uu=1028,Yl=1029,us=1030,Zl=1031;var Jl=1033,$o=33776,jo=33777,Qo=33778,ea=33779,Kl=35840,$l=35841,jl=35842,Ql=35843,ec=36196,tc=37492,nc=37496,ic=37488,sc=37489,ta=37490,rc=37491,oc=37808,ac=37809,lc=37810,cc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,xc=37819,_c=37820,yc=37821,vc=36492,Sc=36494,Mc=36495,bc=36283,Tc=36284,na=36285,wc=36286;var wo=2300,Sl=2301,hl=2302,Oh=2303,Bh=2400,zh=2401,kh=2402;var tp=3200;var ia=0,np=1,Hi="",Jt="srgb",Ao="srgb-linear",Eo="linear",ft="srgb";var ul=7680;var ip=519,sp=512,rp=513,op=514,fu=515,ap=516,lp=517,du=518,pu=519,mu=35044;var gu="300 es",Fn=2e3,Cr=2001;function u0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var f0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(f0.Float16Array=Float16Array);function d0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cp(){let n=Ir("canvas");return n.style.display="block",n}var td={},Pr=null;function Ro(...n){let e="THREE."+n.shift();Pr?Pr("log",e,...n):console.log(e,...n)}function hp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=hp(n);let e="THREE."+n.shift();if(Pr)Pr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function We(...n){n=hp(n);let e="THREE."+n.shift();if(Pr)Pr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function fi(...n){let e=n.join(" ");e in td||(td[e]=!0,Ye(...n))}function up(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var fp={[dl]:dl,[ml]:_l,[gl]:gl,[Rr]:xl,[pl]:pl,[_l]:ml,[yl]:yl,[xl]:Rr},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fh=Math.PI/180,Ml=180/Math.PI;function Ws(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function p0(n,e){return(n%e+e)%e}function dh(n,e,t){return(1-t)*n+t*e}function Ac(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ec(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function pp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],p=r[o+1],x=r[o+2],y=r[o+3];if(h!==y||l!==f||c!==p||u!==x){let d=l*f+c*p+u*x+h*y;d<0&&(f=-f,p=-p,x=-x,y=-y,d=-d);let m=1-a;if(d<.9995){let S=Math.acos(d),I=Math.sin(S);m=Math.sin(m*S)/I,a=Math.sin(a*S)/I,l=l*m+f*a,c=c*m+p*a,u=u*m+x*a,h=h*m+y*a}else{l=l*m+f*a,c=c*m+p*a,u=u*m+x*a,h=h*m+y*a;let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+u*h+l*p-c*f,e[t+1]=l*x+u*f+c*h-a*p,e[t+2]=c*x+u*p+a*f-l*h,e[t+3]=u*x-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h-f*p*x;break;case"YXZ":this._x=f*u*h+c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h+f*p*x;break;case"ZXY":this._x=f*u*h-c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h-f*p*x;break;case"ZYX":this._x=f*u*h-c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h+f*p*x;break;case"YZX":this._x=f*u*h+c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h-f*p*x;break;case"XZY":this._x=f*u*h-c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h+f*p*x;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ph.copy(this).projectOnVector(e),this.sub(ph)}reflect(e){return this.sub(ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ph=new k,nd=new mi,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],x=i[8],y=s[0],d=s[3],m=s[6],S=s[1],I=s[4],M=s[7],R=s[2],v=s[5],g=s[8];return r[0]=o*y+a*S+l*R,r[3]=o*d+a*I+l*v,r[6]=o*m+a*M+l*g,r[1]=c*y+u*S+h*R,r[4]=c*d+u*I+h*v,r[7]=c*m+u*M+h*g,r[2]=f*y+p*S+x*R,r[5]=f*d+p*I+x*v,r[8]=f*m+p*M+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,x=t*h+i*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=h*y,e[1]=(s*c-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mh.makeScale(e,t)),this}rotate(e){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mh.makeRotation(-e)),this}translate(e,t){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mh=new Je,id=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let n={enabled:!0,workingColorSpace:Ao,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ao]:{primaries:e,whitePoint:i,transfer:Eo,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}var st=m0();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cr,bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cr===void 0&&(cr=Ir("canvas")),cr.width=e.width,cr.height=e.height;let s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=cr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g0=0,Lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gh(s[o].image)):r.push(gh(s[o]))}else r=gh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var x0=0,xh=new k,ln=class n extends pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ui,s=ui,r=Kt,o=Vi,a=Qn,l=Sn,c=n.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ws(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xh).x}get height(){return this.source.getSize(xh).y}get depth(){return this.source.getSize(xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Us:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Us:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=iu;ln.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],x=l[9],y=l[2],d=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(x-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(x+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,M=(p+1)/2,R=(m+1)/2,v=(u+f)/4,g=(h+y)/4,_=(x+d)/4;return I>M&&I>R?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=v/i,r=g/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=v/s,r=_/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=g/r,s=_/r),this.set(i,s,r,t),this}let S=Math.sqrt((d-x)*(d-x)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(d-x)/S,this.y=(h-y)/S,this.z=(f-u)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends pi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Tl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Co=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wl=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Mt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,h,f,p,x,y,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,p,x,y,d)}set(e,t,i,s,r,o,a,l,c,u,h,f,p,x,y,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=x,m[11]=y,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),o=1/hr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,x=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+x*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,x=c*u,y=c*h;t[0]=f+y*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,x=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,x=a*u,y=a*h;t[0]=l*u,t[4]=x*c-p,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=x*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+x,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,p=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,y0)}lookAt(e,t,i){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Qi.crossVectors(i,wn),Qi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Qi.crossVectors(i,wn)),Qi.normalize(),Fa.crossVectors(wn,Qi),s[0]=Qi.x,s[4]=Fa.x,s[8]=wn.x,s[1]=Qi.y,s[5]=Fa.y,s[9]=wn.y,s[2]=Qi.z,s[6]=Fa.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],x=i[2],y=i[6],d=i[10],m=i[14],S=i[3],I=i[7],M=i[11],R=i[15],v=s[0],g=s[4],_=s[8],L=s[12],T=s[1],E=s[5],P=s[9],A=s[13],U=s[2],B=s[6],z=s[10],F=s[14],G=s[3],V=s[7],Z=s[11],oe=s[15];return r[0]=o*v+a*T+l*U+c*G,r[4]=o*g+a*E+l*B+c*V,r[8]=o*_+a*P+l*z+c*Z,r[12]=o*L+a*A+l*F+c*oe,r[1]=u*v+h*T+f*U+p*G,r[5]=u*g+h*E+f*B+p*V,r[9]=u*_+h*P+f*z+p*Z,r[13]=u*L+h*A+f*F+p*oe,r[2]=x*v+y*T+d*U+m*G,r[6]=x*g+y*E+d*B+m*V,r[10]=x*_+y*P+d*z+m*Z,r[14]=x*L+y*A+d*F+m*oe,r[3]=S*v+I*T+M*U+R*G,r[7]=S*g+I*E+M*B+R*V,r[11]=S*_+I*P+M*z+R*Z,r[15]=S*L+I*A+M*F+R*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],x=e[3],y=e[7],d=e[11],m=e[15],S=l*p-c*f,I=a*p-c*h,M=a*f-l*h,R=o*p-c*u,v=o*f-l*u,g=o*h-a*u;return t*(y*S-d*I+m*M)-i*(x*S-d*R+m*v)+s*(x*I-y*R+m*g)-r*(x*M-y*v+d*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],x=e[12],y=e[13],d=e[14],m=e[15],S=t*a-i*o,I=t*l-s*o,M=t*c-r*o,R=i*l-s*a,v=i*c-r*a,g=s*c-r*l,_=u*y-h*x,L=u*d-f*x,T=u*m-p*x,E=h*d-f*y,P=h*m-p*y,A=f*m-p*d,U=S*A-I*P+M*E+R*T-v*L+g*_;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=(a*A-l*P+c*E)*B,e[1]=(s*P-i*A-r*E)*B,e[2]=(y*g-d*v+m*R)*B,e[3]=(f*v-h*g-p*R)*B,e[4]=(l*T-o*A-c*L)*B,e[5]=(t*A-s*T+r*L)*B,e[6]=(d*M-x*g-m*I)*B,e[7]=(u*g-f*M+p*I)*B,e[8]=(o*P-a*T+c*_)*B,e[9]=(i*T-t*P-r*_)*B,e[10]=(x*v-y*M+m*S)*B,e[11]=(h*M-u*v-p*S)*B,e[12]=(a*L-o*E-l*_)*B,e[13]=(t*E-i*L+s*_)*B,e[14]=(y*I-x*R-d*S)*B,e[15]=(u*R-h*I+f*S)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,x=r*h,y=o*u,d=o*h,m=a*h,S=l*c,I=l*u,M=l*h,R=i.x,v=i.y,g=i.z;return s[0]=(1-(y+m))*R,s[1]=(p+M)*R,s[2]=(x-I)*R,s[3]=0,s[4]=(p-M)*v,s[5]=(1-(f+m))*v,s[6]=(d+S)*v,s[7]=0,s[8]=(x+I)*g,s[9]=(d-S)*g,s[10]=(1-(f+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=hr.set(s[0],s[1],s[2]).length(),a=hr.set(s[4],s[5],s[6]).length(),l=hr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qn.copy(this);let c=1/o,u=1/a,h=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,t.setFromRotationMatrix(qn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Fn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),x,y;if(l)x=r/(o-r),y=o*r/(o-r);else if(a===Fn)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Cr)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Fn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),x,y;if(l)x=1/(o-r),y=o/(o-r);else if(a===Fn)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===Cr)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},hr=new k,qn=new Mt,_0=new k(0,0,0),y0=new k(1,1,1),Qi=new k,Fa=new k,wn=new k,rd=new Mt,od=new mi,gi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return od.setFromEuler(this),this.setFromQuaternion(od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},v0=0,ad=new k,ur=new mi,Ni=new Mt,Oa=new k,_o=new k,S0=new k,M0=new mi,ld=new k(1,0,0),cd=new k(0,1,0),hd=new k(0,0,1),ud={type:"added"},b0={type:"removed"},fr={type:"childadded",child:null},_h={type:"childremoved",child:null},yh=!0,vh=!0,gn=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new gi,i=new mi,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Je}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=yh,this.matrixWorldAutoUpdate=vh,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(ld,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return ad.copy(e).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ld,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oa.copy(e):Oa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(_o,Oa,this.up):Ni.lookAt(Oa,_o,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Ni),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ud),fr.child=e,this.dispatchEvent(fr),fr.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b0),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ud),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,S0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,M0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh=e}};gn.DEFAULT_UP=new k(0,1,0);var St=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,i),m=this._getHandJoint(c,y);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new St;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=p0(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Sh(o,r,e+1/3),this.g=Sh(o,r,e),this.b=Sh(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function i(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=mp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return st.workingToColorSpace(an.copy(this),e),Math.round(rt(an.r*255,0,255))*65536+Math.round(rt(an.g*255,0,255))*256+Math.round(rt(an.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Jt){st.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(Is),Yn.s===0&&(Yn.h=Is.h),Is.s===0&&(Is.h=Yn.h);let i=dh(Yn.h,Is.h,t),s=dh(Yn.s,Is.s,t),r=dh(Yn.l,Is.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new He;He.NAMES=mp;var Po=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fs=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new k,Ui=new k,Mh=new k,Fi=new k,dr=new k,pr=new k,fd=new k,bh=new k,Th=new k,wh=new k,Ah=new gt,Eh=new gt,Rh=new gt,Nr=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zn.subVectors(s,t),Ui.subVectors(i,t),Mh.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(Ui),l=Zn.dot(Mh),c=Ui.dot(Ui),u=Ui.dot(Mh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,x=(o*u-a*l)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ah.setScalar(0),Eh.setScalar(0),Rh.setScalar(0),Ah.fromBufferAttribute(e,t),Eh.fromBufferAttribute(e,i),Rh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ah,r.x),o.addScaledVector(Eh,r.y),o.addScaledVector(Rh,r.z),o}static isFrontFacing(e,t,i,s){return Zn.subVectors(i,t),Ui.subVectors(e,t),Zn.cross(Ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),Zn.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,i),pr.subVectors(r,i),bh.subVectors(e,i);let l=dr.dot(bh),c=pr.dot(bh);if(l<=0&&c<=0)return t.copy(i);Th.subVectors(e,s);let u=dr.dot(Th),h=pr.dot(Th);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(dr,o);wh.subVectors(e,r);let p=dr.dot(wh),x=pr.dot(wh);if(x>=0&&p<=x)return t.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(pr,a);let d=u*x-p*h;if(d<=0&&h-u>=0&&p-x>=0)return fd.subVectors(r,s),a=(h-u)/(h-u+(p-x)),t.copy(s).addScaledVector(fd,a);let m=1/(d+y+f);return o=y*m,a=f*m,t.copy(i).addScaledVector(dr,o).addScaledVector(pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},is=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ba.copy(i.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(yo),za.subVectors(this.max,yo),mr.subVectors(e.a,yo),gr.subVectors(e.b,yo),xr.subVectors(e.c,yo),!Ch(w0,mr,gr,xr,za)))return!1;es.subVectors(gr,mr),ts.subVectors(xr,gr),Ps.subVectors(mr,xr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ps.z,Ps.y,es.z,0,-es.x,ts.z,0,-ts.x,Ps.z,0,-Ps.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ps.y,Ps.x,0];return Ch(t,mr,gr,xr,za)?(ka.crossVectors(es,ts),t=[ka.x,ka.y,ka.z],Ch(t,mr,gr,xr,za)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new k,new k,new k,new k,new k,new k,new k,new k],Jn=new k,Ba=new is,mr=new k,gr=new k,xr=new k,es=new k,ts=new k,Ps=new k,yo=new k,za=new k,ka=new k,Ls=new k,w0=[1,0,0,0,1,0,0,0,1];function Ch(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ls.fromArray(n,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),u=i.dot(Ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Nt=new k,Ga=new Ge,A0=0,zt=class extends pi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mu,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?Ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pp(e,this.array)}};var Ur=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fr=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},E0=new is,vo=new k,Ih=new k,Or=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):E0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(vo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(Ih)),this.expandByPoint(vo.copy(e.center).sub(Ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},R0=0,Un=new Mt,Ph=new gn,_r=new k,An=new is,So=new is,ci=new k,Va=new k,Ha=new k,kt=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(u0(e)?Fr:Ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Ph.lookAt(e),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Va.addVectors(this.boundingBox.min,An.min),Ha.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Va),this.boundingBox.expandByPoint(Ha)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(Va.addVectors(An.min,So.min),Ha.addVectors(An.max,So.max),An.expandByPoint(Va),An.expandByPoint(Ha)):(An.expandByPoint(So.min),An.expandByPoint(So.max))}An.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ci.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ci));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ci.fromBufferAttribute(a,c),l&&(_r.fromBufferAttribute(e,c),ci.add(_r)),s=Math.max(s,i.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new k,l[L]=new k;let u=new k,h=new k,f=new k,p=new Ge,x=new Ge,y=new Ge,d=new k,m=new k;function S(L,T,E){c[L]=c[T]=c[E]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),p.fromBufferAttribute(r,L),x.fromBufferAttribute(r,T),y.fromBufferAttribute(r,E),h.sub(u),f.sub(u),x.sub(p),y.sub(p);let P=1/(x.x*y.y-y.x*x.y);isFinite(P)&&(d.copy(h).multiplyScalar(y.y).addScaledVector(f,-x.y).multiplyScalar(P),m.copy(f).multiplyScalar(x.x).addScaledVector(h,-y.x).multiplyScalar(P),a[L].add(d),a[T].add(d),a[E].add(d),l[L].add(m),l[T].add(m),l[E].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let L=0,T=I.length;L<T;++L){let E=I[L],P=E.start,A=E.count;for(let U=P,B=Math.min(e.count,P+A);U<B;U+=3)S(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new k,R=new k,v=new k,g=new k;function _(L){v.fromBufferAttribute(s,L),g.copy(v);let T=a[L];M.copy(T),M.sub(v.multiplyScalar(v.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),R.crossVectors(g,T);let P=R.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,P)}for(let L=0,T=i.count;L<T;++L)c[L]&&_(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,u=new k,h=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),y=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,d),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,d),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ci.fromBufferAttribute(e,t),ci.normalize(),e.setXYZ(t,ci.x,ci.y,ci.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,x=0;for(let y=0,d=l.length;y<d;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let m=0;m<u;m++)f[x++]=c[p++]}return new zt(f,u,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mu,this.updateRanges=[],this.version=0,this.uuid=Ws()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function dd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ws()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var mn=new k,Br=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Ec(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pp(e,this.data.array)}},Lh=new k,C0=new k,I0=new Je,Kn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Lh.subVectors(i,t).cross(C0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||I0.getNormalMatrix(e),s=this.coplanarPoint(Lh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},P0=0,xi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=Wr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Jh,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Kn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yr,Mo=new k,vr=new k,Sr=new k,Mr=new Ge,bo=new Ge,gp=new Mt,Wa=new k,To=new k,Xa=new k,pd=new Ge,Dh=new Ge,md=new Ge,Gt=class extends gn{constructor(e=new Ut){if(super(),this.isSprite=!0,this.type="Sprite",yr===void 0){yr=new kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lo(t,5);yr.setIndex([0,1,2,0,2,3]),yr.setAttribute("position",new Br(i,3,0,!1)),yr.setAttribute("uv",new Br(i,2,3,!1))}this.geometry=yr,this.material=e,this.center=new Ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),gp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-Sr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;qa(Wa.set(-.5,-.5,0),Sr,o,vr,s,r),qa(To.set(.5,-.5,0),Sr,o,vr,s,r),qa(Xa.set(.5,.5,0),Sr,o,vr,s,r),pd.set(0,0),Dh.set(1,0),md.set(1,1);let a=e.ray.intersectTriangle(Wa,To,Xa,!1,Mo);if(a===null&&(qa(To.set(-.5,.5,0),Sr,o,vr,s,r),Dh.set(0,1),a=e.ray.intersectTriangle(Wa,Xa,To,!1,Mo),a===null))return;let l=e.ray.origin.distanceTo(Mo);l<e.near||l>e.far||t.push({distance:l,point:Mo.clone(),uv:Nr.getInterpolation(Mo,Wa,To,Xa,pd,Dh,md,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function qa(n,e,t,i,s,r){Mr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(bo.x=r*Mr.x-s*Mr.y,bo.y=s*Mr.x+r*Mr.y):bo.copy(Mr),n.copy(e),n.x+=bo.x,n.y+=bo.y,n.applyMatrix4(gp)}var Bi=new k,Nh=new k,Ya=new k,Za=new k,Al=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Nh.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),Za.copy(this.origin).sub(Nh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ya),a=Za.dot(this.direction),l=-Za.dot(Ya),c=Za.lengthSq(),u=Math.abs(1-o*o),h,f,p,x;if(u>0)if(h=o*l-a,f=o*a-l,x=r*u,h>=0)if(f>=-x)if(f<=x){let y=1/u;h*=y,f*=y,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nh).addScaledVector(Ya,f),p}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,x=t.x-o.x,y=t.y-o.y,d=t.z-o.z,m=i.x-o.x,S=i.y-o.y,I=i.z-o.z,M=Math.abs(l),R=Math.abs(c),v=Math.abs(u),g,_,L,T,E,P,A,U,B,z,F,G;if(M>=R&&M>=v?(L=l,P=h,B=x,G=m,l>=0?(g=c,_=u,T=f,E=p,A=y,U=d,z=S,F=I):(g=u,_=c,T=p,E=f,A=d,U=y,z=I,F=S)):R>=v?(L=c,P=f,B=y,G=S,c>=0?(g=u,_=l,T=p,E=h,A=d,U=x,z=I,F=m):(g=l,_=u,T=h,E=p,A=x,U=d,z=m,F=I)):(L=u,P=p,B=d,G=I,u>=0?(g=l,_=c,T=h,E=f,A=x,U=y,z=m,F=S):(g=c,_=l,T=f,E=h,A=y,U=x,z=S,F=m)),L===0)return null;let V=g/L,Z=_/L,oe=1/L,ge=T-V*P,Ke=E-Z*P,j=A-V*B,he=U-Z*B,Me=z-V*G,Ne=F-Z*G,ae=Me*he-Ne*j,ke=ge*Ne-Ke*Me,Be=j*Ke-he*ge;if(s){if(ae<0||ke<0||Be<0)return null}else if((ae<0||ke<0||Be<0)&&(ae>0||ke>0||Be>0))return null;let te=ae+ke+Be;if(te===0)return null;let be=oe*(ae*P+ke*B+Be*G);return(te>0?be<0:be>0)?null:this.at(be/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gd=new Mt,Ds=new Al,Ja=new Or,xd=new k,Ka=new k,$a=new k,ja=new k,_d=new k,yd=new k,vd=new k,Qa=new Ge,el=new Ge,tl=new Ge,Uh=new gt,nl=new gt,Sd=new k,il=new k,ut=class extends gn{constructor(e=new kt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){nl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Uh.fromBufferAttribute(o[c],t),a?nl.addScaledVector(Uh,h):nl.addScaledVector(Uh.sub(i),h))}i.add(nl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(Ja.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Ja,xd)===null||Ds.origin.distanceToSquared(xd)>(e.far-e.near)**2))&&(gd.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(gd),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let d=f[x],m=o[d.materialIndex],S=Math.max(d.start,p.start),I=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let M=S,R=I;M<R;M+=3){let v=a.getX(M),g=a.getX(M+1),_=a.getX(M+2);s=sl(this,m,e,i,c,u,h,v,g,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let d=x,m=y;d<m;d+=3){let S=a.getX(d),I=a.getX(d+1),M=a.getX(d+2);s=sl(this,o,e,i,c,u,h,S,I,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let d=f[x],m=o[d.materialIndex],S=Math.max(d.start,p.start),I=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let M=S,R=I;M<R;M+=3){let v=M,g=M+1,_=M+2;s=sl(this,m,e,i,c,u,h,v,g,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let d=x,m=y;d<m;d+=3){let S=d,I=d+1,M=d+2;s=sl(this,o,e,i,c,u,h,S,I,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function L0(n,e,t,i,s,r,o,a){let l;if(e.side===xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===cs,a),l===null)return null;il.copy(a),il.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(il);return c<t.near||c>t.far?null:{distance:c,point:il.clone(),object:n}}function sl(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Ka),n.getVertexAttribute("position",l,$a),n.getVertexAttribute("position",c,ja);let u=L0(n,e,t,i,Ka,$a,ja,Sd);if(u){let h=new k;Nr.getBarycoord(Sd,Ka,$a,ja,h),s&&(n.getVertexAttribute("uv",a,Qa),n.getVertexAttribute("uv",l,el),n.getVertexAttribute("uv",c,tl),u.uv=new Ge().addScaledVector(Qa,h.x).addScaledVector(el,h.y).addScaledVector(tl,h.z)),r&&(n.getVertexAttribute("uv1",a,Qa),n.getVertexAttribute("uv1",l,el),n.getVertexAttribute("uv1",c,tl),u.uv1=new Ge().addScaledVector(Qa,h.x).addScaledVector(el,h.y).addScaledVector(tl,h.z)),o&&(n.getVertexAttribute("normal",a,_d),n.getVertexAttribute("normal",l,yd),n.getVertexAttribute("normal",c,vd),u.normal=new k().addScaledVector(_d,h.x).addScaledVector(yd,h.y).addScaledVector(vd,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Nr.getNormal(Ka,$a,ja,f.normal),u.face=f,u.barycoord=h}return u}var El=class extends ln{constructor(e=null,t=1,i=1,s,r,o,a,l,c=bt,u=bt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=new Or,D0=new Ge(.5,.5),rl=new k,ss=class{constructor(e=new Kn,t=new Kn,i=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],x=r[8],y=r[9],d=r[10],m=r[11],S=r[12],I=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-o,p-u,m-x,R-S).normalize(),s[1].setComponents(c+o,p+u,m+x,R+S).normalize(),s[2].setComponents(c+a,p+h,m+y,R+I).normalize(),s[3].setComponents(c-a,p-h,m-y,R-I).normalize(),i)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(c-l,p-f,m-d,R-M).normalize();else if(s[4].setComponents(c-l,p-f,m-d,R-M).normalize(),t===Fn)s[5].setComponents(c+l,p+f,m+d,R+M).normalize();else if(t===Cr)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=D0.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(rl.x=s.normal.x>0?e.max.x:e.min.x,rl.y=s.normal.y>0?e.max.y:e.min.y,rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Md=new Mt,Rl=class n{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ss),i[s].setFromProjectionMatrix(Md,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ss),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Do=class extends ln{constructor(e=[],t=Gi,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Os=class extends ln{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends ln{constructor(e,t,i=$n,s,r,o,a=bt,l=bt,c,u=di,h=1){if(u!==di&&u!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},No=class extends ki{constructor(e,t=$n,i=Gi,s,r,o=bt,a=bt,l,c=di){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Uo=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dt=class n extends kt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function x(y,d,m,S,I,M,R,v,g,_,L){let T=M/g,E=R/_,P=M/2,A=R/2,U=v/2,B=g+1,z=_+1,F=0,G=0,V=new k;for(let Z=0;Z<z;Z++){let oe=Z*E-A;for(let ge=0;ge<B;ge++){let Ke=ge*T-P;V[y]=Ke*S,V[d]=oe*I,V[m]=U,c.push(V.x,V.y,V.z),V[y]=0,V[d]=0,V[m]=v>0?1:-1,u.push(V.x,V.y,V.z),h.push(ge/g),h.push(1-Z/_),F+=1}}for(let Z=0;Z<_;Z++)for(let oe=0;oe<g;oe++){let ge=f+oe+B*Z,Ke=f+oe+B*(Z+1),j=f+(oe+1)+B*(Z+1),he=f+(oe+1)+B*Z;l.push(ge,Ke,he),l.push(Ke,j,he),G+=6}a.addGroup(p,G,L),p+=G,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _i=class n extends kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new k,u=new Ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=i+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rt=class n extends kt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],x=0,y=[],d=i/2,m=0;S(),o===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(u),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(p,2));function S(){let M=new k,R=new k,v=0,g=(t-e)/i;for(let _=0;_<=r;_++){let L=[],T=_/r,E=T*(t-e)+e;for(let P=0;P<=s;P++){let A=P/s,U=A*l+a,B=Math.sin(U),z=Math.cos(U);R.x=E*B,R.y=-T*i+d,R.z=E*z,h.push(R.x,R.y,R.z),M.set(B,g,z).normalize(),f.push(M.x,M.y,M.z),p.push(A,1-T),L.push(x++)}y.push(L)}for(let _=0;_<s;_++)for(let L=0;L<r;L++){let T=y[L][_],E=y[L+1][_],P=y[L+1][_+1],A=y[L][_+1];(e>0||L!==0)&&(u.push(T,E,A),v+=3),(t>0||L!==r-1)&&(u.push(E,P,A),v+=3)}c.addGroup(m,v,0),m+=v}function I(M){let R=x,v=new Ge,g=new k,_=0,L=M===!0?e:t,T=M===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,d*T,0),f.push(0,T,0),p.push(.5,.5),x++;let E=x;for(let P=0;P<=s;P++){let U=P/s*l+a,B=Math.cos(U),z=Math.sin(U);g.x=L*z,g.y=d*T,g.z=L*B,h.push(g.x,g.y,g.z),f.push(0,T,0),v.x=B*.5+.5,v.y=z*.5*T+.5,p.push(v.x,v.y),x++}for(let P=0;P<s;P++){let A=R+P,U=E+P;M===!0?u.push(U,U+1,A):u.push(U+1,U,A),_+=3}c.addGroup(m,_,M===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class n extends Rt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fo=class n extends kt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let I=new k,M=new k,R=new k;for(let v=0;v<t.length;v+=3)p(t[v+0],I),p(t[v+1],M),p(t[v+2],R),l(I,M,R,S)}function l(S,I,M,R){let v=R+1,g=[];for(let _=0;_<=v;_++){g[_]=[];let L=S.clone().lerp(M,_/v),T=I.clone().lerp(M,_/v),E=v-_;for(let P=0;P<=E;P++)P===0&&_===v?g[_][P]=L:g[_][P]=L.clone().lerp(T,P/E)}for(let _=0;_<v;_++)for(let L=0;L<2*(v-_)-1;L++){let T=Math.floor(L/2);L%2===0?(f(g[_][T+1]),f(g[_+1][T]),f(g[_][T])):(f(g[_][T+1]),f(g[_+1][T+1]),f(g[_+1][T]))}}function c(S){let I=new k;for(let M=0;M<r.length;M+=3)I.x=r[M+0],I.y=r[M+1],I.z=r[M+2],I.normalize().multiplyScalar(S),r[M+0]=I.x,r[M+1]=I.y,r[M+2]=I.z}function u(){let S=new k;for(let I=0;I<r.length;I+=3){S.x=r[I+0],S.y=r[I+1],S.z=r[I+2];let M=d(S)/2/Math.PI+.5,R=m(S)/Math.PI+.5;o.push(M,1-R)}x(),h()}function h(){for(let S=0;S<o.length;S+=6){let I=o[S+0],M=o[S+2],R=o[S+4],v=Math.max(I,M,R),g=Math.min(I,M,R);v>.9&&g<.1&&(I<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),R<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function p(S,I){let M=S*3;I.x=e[M+0],I.y=e[M+1],I.z=e[M+2]}function x(){let S=new k,I=new k,M=new k,R=new k,v=new Ge,g=new Ge,_=new Ge;for(let L=0,T=0;L<r.length;L+=9,T+=6){S.set(r[L+0],r[L+1],r[L+2]),I.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),v.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),_.set(o[T+4],o[T+5]),R.copy(S).add(I).add(M).divideScalar(3);let E=d(R);y(v,T+0,S,E),y(g,T+2,I,E),y(_,T+4,M,E)}}function y(S,I,M,R){R<0&&S.x===1&&(o[I]=S.x-1),M.x===0&&M.z===0&&(o[I]=R/2/Math.PI+.5)}function d(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Oo=class n extends Fo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var zr=class n extends Fo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ct=class n extends kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,p=[],x=[],y=[],d=[];for(let m=0;m<u;m++){let S=m*f-o;for(let I=0;I<c;I++){let M=I*h-r;x.push(M,-S,0),y.push(0,0,1),d.push(I/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let I=S+c*m,M=S+c*(m+1),R=S+1+c*(m+1),v=S+1+c*m;p.push(I,M,v),p.push(M,R,v)}this.setIndex(p),this.setAttribute("position",new ct(x,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Bo=class n extends kt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,p=new k,x=new Ge;for(let y=0;y<=s;y++){for(let d=0;d<=i;d++){let m=r+d/i*o;p.x=h*Math.cos(m),p.y=h*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}h+=f}for(let y=0;y<s;y++){let d=y*(i+1);for(let m=0;m<i;m++){let S=m+d,I=S,M=S+i+1,R=S+i+2,v=S+1;a.push(I,M,v),a.push(M,R,v)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var zo=class n extends kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new k,f=new k,p=[],x=[],y=[],d=[];for(let m=0;m<=i;m++){let S=[],I=m/i,M=o+I*a,R=e*Math.cos(M),v=Math.sqrt(e*e-R*R),g=0;m===0&&o===0?g=.5/t:m===i&&l===Math.PI&&(g=-.5/t);for(let _=0;_<=t;_++){let L=_/t,T=s+L*r;h.x=-v*Math.cos(T),h.y=R,h.z=v*Math.sin(T),x.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),d.push(L+g,1-I),S.push(c++)}u.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){let I=u[m][S+1],M=u[m][S],R=u[m+1][S],v=u[m+1][S+1];(m!==0||o>0)&&p.push(I,M,v),(m!==i-1||l<Math.PI)&&p.push(M,R,v)}this.setIndex(p),this.setAttribute("position",new ct(x,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yi=class n extends kt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new k,p=new k,x=new k;for(let y=0;y<=i;y++){let d=o+y/i*a;for(let m=0;m<=s;m++){let S=m/s*r;p.x=(e+t*Math.cos(d))*Math.cos(S),p.y=(e+t*Math.cos(d))*Math.sin(S),p.z=t*Math.sin(d),c.push(p.x,p.y,p.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),x.subVectors(p,f).normalize(),u.push(x.x,x.y,x.z),h.push(m/s),h.push(y/i)}}for(let y=1;y<=i;y++)for(let d=1;d<=s;d++){let m=(s+1)*y+d-1,S=(s+1)*(y-1)+d-1,I=(s+1)*(y-1)+d,M=(s+1)*y+d;l.push(m,S,M),l.push(S,I,M)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(bd(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(bd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=Xs(n[t]);for(let s in i)e[s]=i[s]}return e}function bd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function N0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var xp={clone:Xs,merge:cn},U0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U0,this.fragmentShader=F0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=N0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cl=class extends vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ko=class extends xi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Go=class extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Il=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pl=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function br(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ol(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends rs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zh:r=e,a=2*t-i;break;case kh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zh:o=e,l=2*i-t;break;case kh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),y=x*x,d=y*x,m=-f*d+2*f*y-f*x,S=(1+f)*d+(-1.5-2*f)*y+(-.5+f)*x+1,I=(-1-p)*d+(1.5+p)*y+.5*x,M=p*d-p*y;for(let R=0;R!==a;++R)r[R]=m*o[u+R]+S*o[c+R]+I*o[l+R]+M*o[h+R];return r}},Dl=class extends rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Nl=class extends rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ul=class extends rs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(i-t)/(s-t),y=1-x;for(let d=0;d!==a;++d)r[d]=o[c+d]*y+o[l+d]*x;return r}let f=a*2,p=e-1;for(let x=0;x!==a;++x){let y=o[c+x],d=o[l+x],m=p*f+x*2,S=h[m],I=h[m+1],M=e*f+x*2,R=u[M],v=u[M+1],g=B0(i,t,S,R,s);r[x]=_p(g,y,I,v,d)}return r}};function _p(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function O0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function B0(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=_p(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=O0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Rn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ol(e.settings)&&(i.settings={inTangents:br(e.settings.inTangents,Array),outTangents:br(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wo:t=this.InterpolantFactoryMethodDiscrete;break;case Sl:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break;case Oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Sl;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ol(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ol(this.settings)&&(wd(this.settings.inTangents,e),wd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&d0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===hl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,p=h+i;for(let x=0;x!==i;++x){let y=t[h+x];if(y!==t[f+x]||y!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ol(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Td(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function wd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Sl;var os=class extends Rn{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=wo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};Fl.prototype.ValueTypeName="color";var Ol=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};Ol.prototype.ValueTypeName="number";var Bl=class extends rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vo=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Rn{constructor(e,t,i){super(e,t,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=wo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};zl.prototype.ValueTypeName="vector";var fl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ad(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ad(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ad(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var kl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],x=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yp=new kl,kr=class{constructor(e){this.manager=e!==void 0?e:yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=new WeakMap,Gl=class extends kr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Tr.get(o);h===void 0&&(h=[],Tr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Ir("img");function l(){u(),t&&t(this);let h=Tr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Tr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),fl.remove(`image:${e}`);let f=Tr.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onError&&x.onError(h)}Tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fl.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ho=class extends kr{constructor(e){super(e)}load(e,t,i,s){let r=new ln,o=new Gl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Gr=class extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zs=class extends Gr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Fh=new Mt,Ed=new k,Rd=new k,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),Rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Cr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},al=new k,ll=new mi,hi=new k,Xo=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(al,ll,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ll,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(al,ll,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ll,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ns=new k,Cd=new Ge,Id=new Ge,qt=class extends Xo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ml*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Id),t.subVectors(Id,Cd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Gh=class extends Wo{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},ks=class extends Gr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},qo=class extends Xo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vh=class extends Wo{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wr=-90,Ar=1,Vr=class extends gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(wr,Ar,e,t);s.layers=this.layers,this.add(s);let r=new qt(wr,Ar,e,t);r.layers=this.layers,this.add(r);let o=new qt(wr,Ar,e,t);o.layers=this.layers,this.add(o);let a=new qt(wr,Ar,e,t);a.layers=this.layers,this.add(a);let l=new qt(wr,Ar,e,t);l.layers=this.layers,this.add(l);let c=new qt(wr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Vl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _u="\\[\\]\\.:\\/",z0=new RegExp("["+_u+"]","g"),yu="[^"+_u+"]",k0="[^"+_u.replace("\\.","")+"]",G0=/((?:WC+[\/:])*)/.source.replace("WC",yu),V0=/(WCOD+)?/.source.replace("WCOD",k0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),W0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),X0=new RegExp("^"+G0+V0+H0+W0+"$"),q0=["material","materials","bones","map"],cl=["__proto__","constructor","prototype"],Hh=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(e){let t=X0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);q0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(cl.includes(i)||cl.includes(t.objectIndex)||cl.includes(s)||cl.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Hh;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iS=new Float32Array(1);var Wh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function vu(n,e,t,i){let s=Y0(i);switch(t){case cu:return n*e;case uu:return n*e/s.components*s.byteLength;case Yl:return n*e/s.components*s.byteLength;case us:return n*e*2/s.components*s.byteLength;case Zl:return n*e*2/s.components*s.byteLength;case hu:return n*e*3/s.components*s.byteLength;case Qn:return n*e*4/s.components*s.byteLength;case Jl:return n*e*4/s.components*s.byteLength;case $o:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qo:case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:case Ql:return Math.max(n,16)*Math.max(e,8)/4;case Kl:case jl:return Math.max(n,8)*Math.max(e,8)/2;case ec:case tc:case ic:case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nc:case ta:case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case vc:case Sc:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bc:case Tc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case na:case wc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Y0(n){switch(n){case Sn:case ru:return{byteLength:1,components:1};case Xr:case ou:case jn:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case $n:case Wl:case Mn:return{byteLength:4,components:1};case au:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gp(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function eg(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let x=1;x<f.length;x++){let y=f[p],d=f[x];d.start<=y.start+y.count+1?y.count=Math.max(y.count,d.start+d.count-y.start):(++p,f[p]=d)}f.length=p+1;for(let x=0,y=f.length;x<y;x++){let d=f[x];n.bufferSubData(u,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ng=`#ifdef USE_ALPHAHASH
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
#endif`,ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ag=`#ifdef USE_AOMAP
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
#endif`,lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cg=`#ifdef USE_BATCHING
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
#endif`,hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pg=`#ifdef USE_IRIDESCENCE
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
#endif`,mg=`#ifdef USE_BUMPMAP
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qg=`#ifdef USE_ANISOTROPY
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
#endif`,Yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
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
#endif`,jg=`uniform sampler2D dfgLUT;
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
}`,Qg=`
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hx=`#if defined( USE_POINTS_UV )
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
#endif`,ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,px=`#if defined( USE_MORPHCOLORS )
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
#endif`,mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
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
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t_=`uniform sampler2D t2D;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform float backgroundBlurriness;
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`#include <common>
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
}`,a_=`#if DEPTH_PACKING == 3200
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
}`,l_=`#define DISTANCE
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
}`,c_=`#define DISTANCE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`uniform float scale;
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#define LAMBERT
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
}`,x_=`#define LAMBERT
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
}`,__=`#define MATCAP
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
}`,y_=`#define MATCAP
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
}`,v_=`#define NORMAL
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
}`,S_=`#define NORMAL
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
}`,M_=`#define PHONG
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
}`,b_=`#define PHONG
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
}`,T_=`#define STANDARD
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
}`,w_=`#define STANDARD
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
}`,A_=`#define TOON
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
}`,E_=`#define TOON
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
}`,R_=`uniform float size;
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
}`,C_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,P_=`uniform vec3 color;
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
}`,L_=`uniform float rotation;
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
}`,D_=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:tg,alphahash_pars_fragment:ng,alphamap_fragment:ig,alphamap_pars_fragment:sg,alphatest_fragment:rg,alphatest_pars_fragment:og,aomap_fragment:ag,aomap_pars_fragment:lg,batching_pars_vertex:cg,batching_vertex:hg,begin_vertex:ug,beginnormal_vertex:fg,bsdfs:dg,iridescence_fragment:pg,bumpmap_pars_fragment:mg,clipping_planes_fragment:gg,clipping_planes_pars_fragment:xg,clipping_planes_pars_vertex:_g,clipping_planes_vertex:yg,color_fragment:vg,color_pars_fragment:Sg,color_pars_vertex:Mg,color_vertex:bg,common:Tg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Eg,emissivemap_fragment:Rg,emissivemap_pars_fragment:Cg,colorspace_fragment:Ig,colorspace_pars_fragment:Pg,envmap_fragment:Lg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ng,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:qg,envmap_vertex:Fg,fog_vertex:Og,fog_pars_vertex:Bg,fog_fragment:zg,fog_pars_fragment:kg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:Wg,lights_pars_begin:Xg,lights_toon_fragment:Yg,lights_toon_pars_fragment:Zg,lights_phong_fragment:Jg,lights_phong_pars_fragment:Kg,lights_physical_fragment:$g,lights_physical_pars_fragment:jg,lights_fragment_begin:Qg,lights_fragment_maps:ex,lights_fragment_end:tx,lightprobes_pars_fragment:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ox,map_fragment:ax,map_pars_fragment:lx,map_particle_fragment:cx,map_particle_pars_fragment:hx,metalnessmap_fragment:ux,metalnessmap_pars_fragment:fx,morphinstance_vertex:dx,morphcolor_vertex:px,morphnormal_vertex:mx,morphtarget_pars_vertex:gx,morphtarget_vertex:xx,normal_fragment_begin:_x,normal_fragment_maps:yx,normal_pars_fragment:vx,normal_pars_vertex:Sx,normal_vertex:Mx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:Ex,opaque_fragment:Rx,packing:Cx,premultiplied_alpha_fragment:Ix,project_vertex:Px,dithering_fragment:Lx,dithering_pars_fragment:Dx,roughnessmap_fragment:Nx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:Fx,shadowmap_pars_vertex:Ox,shadowmap_vertex:Bx,shadowmask_pars_fragment:zx,skinbase_vertex:kx,skinning_pars_vertex:Gx,skinning_vertex:Vx,skinnormal_vertex:Hx,specularmap_fragment:Wx,specularmap_pars_fragment:Xx,tonemapping_fragment:qx,tonemapping_pars_fragment:Yx,transmission_fragment:Zx,transmission_pars_fragment:Jx,uv_pars_fragment:Kx,uv_pars_vertex:$x,uv_vertex:jx,worldpos_vertex:Qx,background_vert:e_,background_frag:t_,backgroundCube_vert:n_,backgroundCube_frag:i_,cube_vert:s_,cube_frag:r_,depth_vert:o_,depth_frag:a_,distance_vert:l_,distance_frag:c_,equirect_vert:h_,equirect_frag:u_,linedashed_vert:f_,linedashed_frag:d_,meshbasic_vert:p_,meshbasic_frag:m_,meshlambert_vert:g_,meshlambert_frag:x_,meshmatcap_vert:__,meshmatcap_frag:y_,meshnormal_vert:v_,meshnormal_frag:S_,meshphong_vert:M_,meshphong_frag:b_,meshphysical_vert:T_,meshphysical_frag:w_,meshtoon_vert:A_,meshtoon_frag:E_,points_vert:R_,points_frag:C_,shadow_vert:I_,shadow_frag:P_,sprite_vert:L_,sprite_frag:D_},oa=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Do(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dt(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Gs});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===Vi&&(t.minFilter=Kt),new Vr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ic=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new ut(new dt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Gi||e.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pc(n,e,t){return new oa(n,{minFilter:Vi,generateMipmaps:e,type:jn,colorSpace:Ao,depthBuffer:t})}function Yr(n,e,t){return new vi({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:xn,blending:Gs,depthTest:!1,depthWrite:!1})}function vp(n){return Yr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sp(n){return Yr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N_=256,Mp=256,U_=512,bu=class{constructor(e){this._cubeMapGenerator=new Ic(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ac(6/r),16),N_),a=Math.min(2*o,Mp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Pc(o,!1,!1),i.texture.minFilter=Kt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=F_());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gi||e.mapping===hs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ac(s),Mp),U_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function F_(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ti={basic:{uniforms:cn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:cn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:cn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:cn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:cn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new He(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:cn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:cn([Te.points,Te.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:cn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:cn([Te.common,Te.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:cn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:cn([Te.sprite,Te.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:cn([Te.common,Te.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:cn([Te.lights,Te.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Ti.physical={uniforms:cn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Rc={r:0,b:0,g:0},O_=new Mt,Vp=new Je;Vp.set(-1,0,0,0,1,0,0,0,1);function B_(n,e,t,i,s,r){let o=new He(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,x=null;function y(R){let v=R.isScene===!0?R.background:null;if(v&&v.isTexture){let g=v.mapping;(g===Gi||g===hs||g===Jo||g===Ko)&&R.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=d(R):v=e.get(v)}return v}function d(R){let v=R.background,g=p.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(R,g));let _=R.backgroundBlurriness;if(g.texture!==v||g.version!==v.pmremVersion||g.blurriness!==_){let L=v.image;if(!(L&&(v.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new bu(n)),g.renderTarget=x.fromTexture(v,_,g.renderTarget),g.texture!==v&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),v.addEventListener("dispose",g.onTextureDispose),g.texture=v),g.version=v.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function m(R){let v=!1,g=y(R);g===null?I(o,a):g&&g.isColor&&(I(g,1),v=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(R,v){let g=y(v);g&&g.isCubeTexture?(c===void 0&&(c=new ut(new dt(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Xs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O_.makeRotationFromEuler(v.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vp),c.material.toneMapped=st.getTransfer(g.colorSpace)!==ft,(u!==g||h!==g.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,f=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ut(new Ct(2,2),new vi({name:"BackgroundMaterial",uniforms:Xs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=st.getTransfer(g.colorSpace)!==ft,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,h=g.version,f=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function I(R,v){R.getRGB(Rc,xu(n)),t.buffers.color.setClear(Rc.r,Rc.g,Rc.b,v,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(R,v=1){o.set(R),a=v,I(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,I(o,a)},render:m,addToRenderList:S,dispose:M}}function z_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(E,P,A,U,B){let z=!1,F=h(E,U,A,P);r!==F&&(r=F,c(r.object)),z=p(E,U,A,B),z&&x(E,U,A,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(E,P,A,U),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function h(E,P,A,U){let B=U.wireframe===!0,z=i[P.id];z===void 0&&(z={},i[P.id]=z);let F=E.isInstancedMesh===!0?E.id:0,G=z[F];G===void 0&&(G={},z[F]=G);let V=G[A.id];V===void 0&&(V={},G[A.id]=V);let Z=V[B];return Z===void 0&&(Z=f(l()),V[B]=Z),Z}function f(E){let P=[],A=[],U=[];for(let B=0;B<t;B++)P[B]=0,A[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:A,attributeDivisors:U,object:E,attributes:{},index:null}}function p(E,P,A,U){let B=r.attributes,z=P.attributes,F=0,G=A.getAttributes();for(let V in G)if(G[V].location>=0){let oe=B[V],ge=z[V];if(ge===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(ge=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(ge=E.instanceColor)),oe===void 0||oe.attribute!==ge||ge&&oe.data!==ge.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function x(E,P,A,U){let B={},z=P.attributes,F=0,G=A.getAttributes();for(let V in G)if(G[V].location>=0){let oe=z[V];oe===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(oe=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(oe=E.instanceColor));let ge={};ge.attribute=oe,oe&&oe.data&&(ge.data=oe.data),B[V]=ge,F++}r.attributes=B,r.attributesNum=F,r.index=U}function y(){let E=r.newAttributes;for(let P=0,A=E.length;P<A;P++)E[P]=0}function d(E){m(E,0)}function m(E,P){let A=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;A[E]=1,U[E]===0&&(n.enableVertexAttribArray(E),U[E]=1),B[E]!==P&&(n.vertexAttribDivisor(E,P),B[E]=P)}function S(){let E=r.newAttributes,P=r.enabledAttributes;for(let A=0,U=P.length;A<U;A++)P[A]!==E[A]&&(n.disableVertexAttribArray(A),P[A]=0)}function I(E,P,A,U,B,z,F){F===!0?n.vertexAttribIPointer(E,P,A,B,z):n.vertexAttribPointer(E,P,A,U,B,z)}function M(E,P,A,U){y();let B=U.attributes,z=A.getAttributes(),F=P.defaultAttributeValues;for(let G in z){let V=z[G];if(V.location>=0){let Z=B[G];if(Z===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),Z!==void 0){let oe=Z.normalized,ge=Z.itemSize,Ke=e.get(Z);if(Ke===void 0)continue;let j=Ke.buffer,he=Ke.type,Me=Ke.bytesPerElement,Ne=he===n.INT||he===n.UNSIGNED_INT||Z.gpuType===Wl;if(Z.isInterleavedBufferAttribute){let ae=Z.data,ke=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Be=Z.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)m(V.location+te,ae.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let te=0;te<V.locationSize;te++)d(V.location+te);n.bindBuffer(n.ARRAY_BUFFER,j);for(let te=0;te<V.locationSize;te++)I(V.location+te,ge/V.locationSize,he,oe,ke*Me,(Be+ge/V.locationSize*te)*Me,Ne)}else{if(Z.isInstancedBufferAttribute){for(let ae=0;ae<V.locationSize;ae++)m(V.location+ae,Z.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ae=0;ae<V.locationSize;ae++)d(V.location+ae);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ae=0;ae<V.locationSize;ae++)I(V.location+ae,ge/V.locationSize,he,oe,ge*Me,ge/V.locationSize*ae*Me,Ne)}}else if(F!==void 0){let oe=F[G];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(V.location,oe);break;case 3:n.vertexAttrib3fv(V.location,oe);break;case 4:n.vertexAttrib4fv(V.location,oe);break;default:n.vertexAttrib1fv(V.location,oe)}}}}S()}function R(){L();for(let E in i){let P=i[E];for(let A in P){let U=P[A];for(let B in U){let z=U[B];for(let F in z)u(z[F].object),delete z[F];delete U[B]}}delete i[E]}}function v(E){if(i[E.id]===void 0)return;let P=i[E.id];for(let A in P){let U=P[A];for(let B in U){let z=U[B];for(let F in z)u(z[F].object),delete z[F];delete U[B]}}delete i[E.id]}function g(E){for(let P in i){let A=i[P];for(let U in A){let B=A[U];if(B[E.id]===void 0)continue;let z=B[E.id];for(let F in z)u(z[F].object),delete z[F];delete B[E.id]}}}function _(E){for(let P in i){let A=i[P],U=E.isInstancedMesh===!0?E.id:0,B=A[U];if(B!==void 0){for(let z in B){let F=B[z];for(let G in F)u(F[G].object),delete F[G];delete B[z]}delete A[U],Object.keys(A).length===0&&delete i[P]}}}function L(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:v,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:d,disableUnusedAttributes:S}}function k_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function G_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Qn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let _=g===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Sn&&g!==Mn&&!_&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:M,maxSamples:R,samples:v}}function V_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Kn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let x=h.clippingPlanes,y=h.clipIntersection,d=h.clipShadows,m=n.get(h);if(!s||x===null||x.length===0||r&&!d)r?u(null):c();else{let S=r?0:i,I=S*4,M=m.clippingState||null;l.value=M,M=u(x,f,I,p);for(let R=0;R!==I;++R)M[R]=t[R];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,x){let y=h!==null?h.length:0,d=null;if(y!==0){if(d=l.value,x!==!0||d===null){let m=p+y*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(d===null||d.length<m)&&(d=new Float32Array(m));for(let I=0,M=p;I!==y;++I,M+=4)o.copy(h[I]).applyMatrix4(S,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}var bp=256,H_=3,W_=20,Hp=256,Wp=16,X_=3,q_=new k,Y_=new He,Lc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ic(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=q_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Y_));let d=new Vr(i,s,u);return d.position.copy(a),d.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=x,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bp,Ac(e))}_fromTexture(e,t){e.mapping===Gi||e.mapping===hs?this._setSize(e.image.length===0?bp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Pc(e,!1,!1),i=Math.log2(e)-H_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Z_(),this._integrationMaterial=J_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-X_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Hp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=K_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Z_(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hp}u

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
	`)}function J_(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wp}},`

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
	`)}function K_(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W_}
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
	`)}function $_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Jo||p===Ko)if(e.has(f)){let x=e.get(f).texture;return a(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let y=new oa(x.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,x=p===Jo||p===Ko,y=p===Gi||p===hs;if(x||y){let d=t.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Lc(n)),d=x?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let S=f.image;return x&&S&&S.height>0||y&&S&&l(S)?(i===null&&(i=new Lc(n)),d=x?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function a(f,p){return p===Jo?f.mapping=Gi:p===Ko&&(f.mapping=hs),f}function l(f){let p=0,x=6;for(let y=0;y<x;y++)f[y]!==void 0&&p++;return p===x}function c(f){let p=f.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function j_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&fi("WebGLRenderer: "+i+" extension not supported."),s}}}function Q_(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let d in x.attributes)e.remove(x.attributes[d]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(x){let y=x.attributes;for(let d in y)e.update(y[d],n.ARRAY_BUFFER)}function h(x){let y=x.index,d=x.attributes.position,m=0;if(d===void 0)return;let S=y!==null?y.count:d.count-1,I=d.count>=65535?Fr:Ur,M=new I(Math.ceil(S/3)*6,1),R=M.array;if(y!==null){let g=y.array;m=y.version;for(let _=0,L=0;_<S;_+=3){let T=g[_+0],E=g[_+1],P=g[_+2];R[L++]=T,R[L++]=E,R[L++]=E,R[L++]=P,R[L++]=P,R[L++]=T}}else{m=d.version;for(let g=0,_=0;g<S;g+=3){let L=g+0,T=g+1,E=g+2;R[_++]=L,R[_++]=T,R[_++]=T,R[_++]=E,R[_++]=E,R[_++]=L}}M.version=m;let v=r.get(x);v&&e.remove(v),r.set(x,M)}function f(x){let y=r.get(x);if(y){let d=x.index;d!==null&&y.version<d.version&&h(x)}else h(x);return r.get(x)}function p(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function ey(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*o,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let y=0;for(let d=0;d<p;d++)y+=f[d];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ty(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ny(n,e,t){let i=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let L=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],I=0;p===!0&&(I=1),x===!0&&(I=2),y===!0&&(I=3);let M=a.attributes.position.count*I,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*R*4*h),g=new Co(v,M,R,h);g.type=Mn,g.needsUpdate=!0;let _=I*4;for(let T=0;T<h;T++){let E=d[T],P=m[T],A=S[T],U=M*R*4*T;for(let B=0;B<E.count;B++){let z=B*_;p===!0&&(s.fromBufferAttribute(E,B),v[U+z+0]=s.x,v[U+z+1]=s.y,v[U+z+2]=s.z,v[U+z+3]=0),x===!0&&(s.fromBufferAttribute(P,B),v[U+z+4]=s.x,v[U+z+5]=s.y,v[U+z+6]=s.z,v[U+z+7]=0),y===!0&&(s.fromBufferAttribute(A,B),v[U+z+8]=s.x,v[U+z+9]=s.y,v[U+z+10]=s.z,v[U+z+11]=A.itemSize===4?s.w:1)}}f={count:h,texture:g,size:new Ge(M,R)},i.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function iy(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var sy={[Kh]:"LINEAR_TONE_MAPPING",[$h]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[Qh]:"ACES_FILMIC_TONE_MAPPING",[tu]:"AGX_TONE_MAPPING",[nu]:"NEUTRAL_TONE_MAPPING",[eu]:"CUSTOM_TONE_MAPPING"};function ry(n,e,t,i,s,r){let o=new En(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new kt;u.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ct([0,2,0,0,2,0],2));let h=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ut(u,h),p=new qo(-1,1,1,-1,0,1),x=null,y=null,d=!1,m,S=null,I=[],M=!1,R=performance.now();this.setSize=function(v,g){o.setSize(v,g),a!==null&&a.setSize(v,g),l!==null&&l.setSize(v,g);for(let _=0;_<I.length;_++){let L=I[_];L.setSize&&L.setSize(v,g)}},this.setEffects=function(v){I=v,M=I.length>0&&I[0].isRenderPass===!0;let g=o.width,_=o.height;I.length>0&&a===null&&(a=new En(g,_,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new En(g,_,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&I.some(T=>T.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new ki(g,_),r===!0&&(c.format=Mi,c.type=Hs)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let T=0;T<I.length;T++){let E=I[T];E.setSize&&E.setSize(g,_),L&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(v,g){if(d||v.toneMapping===Si&&I.length===0)return!1;if(S=g,g!==null){let _=g.width,L=g.height;(o.width!==_||o.height!==L)&&this.setSize(_,L)}return M===!1&&v.setRenderTarget(o),m=v.toneMapping,v.toneMapping=Si,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=m,d=!0;let g=performance.now(),_=(g-R)/1e3;R=g;let L=o,T=a;for(let E=0;E<I.length;E++){let P=I[E];P.enabled!==!1&&(P.render(v,T,L,_),P.needsSwap!==!1&&(L=T,T=T===a?l:a))}if(x!==v.outputColorSpace||y!==v.toneMapping){x=v.outputColorSpace,y=v.toneMapping,h.defines={},st.getTransfer(x)===ft&&(h.defines.SRGB_TRANSFER="");let E=sy[y];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,v.setRenderTarget(S),v.render(f,p),S=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Xp=new ln,qp=new ki(1,1),Yp=new No(1),Zp=new Co,Jp=new wl,Kp=new Do,Tp=[],wp=[],Ap=new Float32Array(16),Ep=new Float32Array(9),Rp=new Float32Array(4);function Zr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nc(n,e){let t=wp[e];t===void 0&&(t=new Int32Array(e),wp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function oy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function hy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;Rp.set(i),n.uniformMatrix2fv(this.addr,!1,Rp),Ht(t,i)}}function uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;Ep.set(i),n.uniformMatrix3fv(this.addr,!1,Ep),Ht(t,i)}}function fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;Ap.set(i),n.uniformMatrix4fv(this.addr,!1,Ap),Ht(t,i)}}function dy(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function my(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function Uc(n){return n.version===0&&(n.compareFunction=pu,n.needsUpdate=!0),n}function Sy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Uc(qp):r=Xp,t.setTexture2D(e||r,s)}function My(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jp,s)}function by(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Uc(Yp):r=Kp,t.setTextureCube(e||r,s)}function Ty(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Zp,s)}function wy(n){switch(n){case 5126:return oy;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return _y;case 36295:return yy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Ty}}function Ay(n,e){n.uniform1fv(this.addr,e)}function Ey(n,e){let t=Zr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ry(n,e){let t=Zr(e,this.size,3);n.uniform3fv(this.addr,t)}function Cy(n,e){let t=Zr(e,this.size,4);n.uniform4fv(this.addr,t)}function Iy(n,e){let t=Zr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Py(n,e){let t=Zr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ly(n,e){let t=Zr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dy(n,e){n.uniform1iv(this.addr,e)}function Ny(n,e){n.uniform2iv(this.addr,e)}function Uy(n,e){n.uniform3iv(this.addr,e)}function Fy(n,e){n.uniform4iv(this.addr,e)}function Oy(n,e){n.uniform1uiv(this.addr,e)}function By(n,e){n.uniform2uiv(this.addr,e)}function zy(n,e){n.uniform3uiv(this.addr,e)}function ky(n,e){n.uniform4uiv(this.addr,e)}function Gy(n,e,t){let i=this.cache,s=e.length,r=Nc(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Uc(qp):o=Xp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Vy(n,e,t){let i=this.cache,s=e.length,r=Nc(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jp,r[o])}function Hy(n,e,t){let i=this.cache,s=e.length,r=Nc(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Uc(Yp):o=Kp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Wy(n,e,t){let i=this.cache,s=e.length,r=Nc(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zp,r[o])}function Xy(n){switch(n){case 5126:return Ay;case 35664:return Ey;case 35665:return Ry;case 35666:return Cy;case 35674:return Iy;case 35675:return Py;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Uy;case 35669:case 35673:return Fy;case 5125:return Oy;case 36294:return By;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Wy}}var Tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wy(t.type)}},wu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xy(t.type)}},Au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Su=/(\w+)(\])?(\[|\.)?/g;function Cp(n,e){n.seq.push(e),n.map[e.id]=e}function qy(n,e,t){let i=n.name,s=i.length;for(Su.lastIndex=0;;){let r=Su.exec(i),o=Su.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cp(t,c===void 0?new Tu(a,n,e):new wu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Au(a),Cp(t,h)),t=h}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);qy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ip(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Yy=37297,Zy=0;function Jy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Pp=new Je;function Ky(n){st._getMatrix(Pp,st.workingColorSpace,n);let e=`mat3( ${Pp.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Eo:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Lp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Jy(n.getShaderSource(e),a)}else return r}function $y(n,e){let t=Ky(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jy={[Kh]:"Linear",[$h]:"Reinhard",[jh]:"Cineon",[Qh]:"ACESFilmic",[tu]:"AgX",[nu]:"Neutral",[eu]:"Custom"};function Qy(n,e){let t=jy[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cc=new k;function ev(){st.getLuminanceCoefficients(Cc);let n=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function nv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function iv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ra(n){return n!==""}function Dp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Np(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(n){return n.replace(sv,rv)}function rv(n,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Eu(t)}var ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(n){return n.replace(ov,av)}function av(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var lv={[Yo]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function cv(n){return lv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hv={[hs]:"ENVMAP_MODE_REFRACTION"};function uv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fv={[Zo]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[Qd]:"ENVMAP_BLENDING_ADD"};function dv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fv[n.combine]||"ENVMAP_BLENDING_NONE"}function pv(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=cv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=uv(t),h=dv(t),f=tv(t),p=nv(r),x=s.createProgram(),y,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ra).join(`
`),y.length>0&&(y+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ra).join(`
`),d.length>0&&(d+=`
`)):(y=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),d=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?et.tonemapping_pars_fragment:"",t.toneMapping!==Si?Qy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,$y("linearToOutputTexel",t.outputColorSpace),ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),o=Eu(o),o=Dp(o,t),o=Np(o,t),a=Eu(a),a=Dp(a,t),a=Np(a,t),o=Up(o),a=Up(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",t.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=m+y+o,I=m+d+a,M=Ip(s,s.VERTEX_SHADER,S),R=Ip(s,s.FRAGMENT_SHADER,I);s.attachShader(x,M),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function v(T){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(M)||"",A=s.getShaderInfoLog(R)||"",U=E.trim(),B=P.trim(),z=A.trim(),F=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,R);else{let V=Lp(s,M,"vertex"),Z=Lp(s,R,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+V+`
`+Z)}else U!==""?Ye("WebGLProgram: Program Info Log:",U):(B===""||z==="")&&(G=!1);G&&(T.diagnostics={runnable:F,programLog:U,vertexShader:{log:B,prefix:y},fragmentShader:{log:z,prefix:d}})}s.deleteShader(M),s.deleteShader(R),g=new qr(s,x),_=iv(s,x)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let _;this.getAttributes=function(){return _===void 0&&v(this),_};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,Yy)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=R,this}var mv=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Cu(e),t.set(e,i)),i}},Cu=class{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}};function gv(n){return n===us||n===ta||n===na}function xv(n,e,t,i,s,r){let o=new Io,a=new Ru,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,_,L,T,E,P){let A=T.fog,U=E.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=e.get(g.envMap||B,z),G=f[g.type],V=i.precision;g.precision!==null&&(V=i.getMaxPrecision(g.precision),V!==g.precision&&Ye("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,oe=Z!==void 0?Z.length:0,ge=0;U.morphAttributes.position!==void 0&&(ge=1),U.morphAttributes.normal!==void 0&&(ge=2),U.morphAttributes.color!==void 0&&(ge=3);let Ke,j,he,Me;if(G){let Se=Ti[G];Ke=Se.vertexShader,j=Se.fragmentShader}else{Ke=g.vertexShader,j=g.fragmentShader;let Se=a.getVertexShaderStage(g),Qe=a.getFragmentShaderStage(g);a.update(g,Se,Qe),he=Se.id,Me=Qe.id}let Ne=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),ke=E.isInstancedMesh===!0,Be=E.isBatchedMesh===!0,te=!!g.map,be=!!g.matcap,Fe=!!F,ye=Fe&&F.isPMREMTexture===!0,Le=!!g.aoMap,$e=!!g.lightMap,at=!!g.bumpMap&&g.wireframe===!1,tt=!!g.normalMap,Tn=!!g.displacementMap,Ot=!!g.emissiveMap,dn=!!g.metalnessMap,vn=!!g.roughnessMap,q=g.anisotropy>0,D=g.clearcoat>0,ue=g.diffuseRoughness>0,de=g.dispersion>0,xe=g.retroreflectivity>0,Q=g.iridescence>0,Ve=g.sheen>0,Ae=g.transmission>0,Re=q&&!!g.anisotropyMap,C=D&&!!g.clearcoatMap,b=D&&!!g.clearcoatNormalMap,H=D&&!!g.clearcoatRoughnessMap,ie=ue&&!!g.diffuseRoughnessMap,ee=Q&&!!g.iridescenceMap,le=Q&&!!g.iridescenceThicknessMap,ne=Ve&&!!g.sheenColorMap,J=Ve&&!!g.sheenRoughnessMap,K=!!g.specularMap,fe=!!g.specularColorMap,Ce=!!g.specularIntensityMap,N=Ae&&!!g.transmissionMap,$=Ae&&!!g.thicknessMap,se=!!g.gradientMap,ce=!!g.alphaMap,_e=g.alphaTest>0,ve=!!g.alphaHash,Xe=!!g.extensions,re=Si;g.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(re=n.toneMapping);let je=ye?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ue={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:Ke,fragmentShader:j,defines:g.defines,customVertexShaderID:he,customFragmentShaderID:Me,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:Be,batchingColor:Be&&E._colorsTexture!==null,instancing:ke,instancingColor:ke&&E.instanceColor!==null,instancingMorph:ke&&E.morphTexture!==null,outputColorSpace:Ne===null?n.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:te,matcap:be,envMap:Fe,envMapMode:Fe&&F.mapping,envMapPMREM:ye,envMapMaxLod:ye?je.length-1:null,envMapSize:ye?je[0].width:null,aoMap:Le,lightMap:$e,bumpMap:at,normalMap:tt,displacementMap:Tn,emissiveMap:Ot,normalMapObjectSpace:tt&&g.normalMapType===np,normalMapTangentSpace:tt&&g.normalMapType===ia,packedNormalMap:tt&&g.normalMapType===ia&&gv(g.normalMap.format),metalnessMap:dn,roughnessMap:vn,anisotropy:q,anisotropyMap:Re,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:ue,diffuseRoughnessMap:ie,dispersion:de,retroreflection:xe,iridescence:Q,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:Ve,sheenColorMap:ne,sheenRoughnessMap:J,specularMap:K,specularColorMap:fe,specularIntensityMap:Ce,transmission:Ae,transmissionMap:N,thicknessMap:$,gradientMap:se,opaque:g.transparent===!1&&g.blending===Wr&&g.alphaToCoverage===!1,alphaMap:ce,alphaTest:_e,alphaHash:ve,combine:g.combine,mapUv:te&&p(g.map.channel),aoMapUv:Le&&p(g.aoMap.channel),lightMapUv:$e&&p(g.lightMap.channel),bumpMapUv:at&&p(g.bumpMap.channel),normalMapUv:tt&&p(g.normalMap.channel),displacementMapUv:Tn&&p(g.displacementMap.channel),emissiveMapUv:Ot&&p(g.emissiveMap.channel),metalnessMapUv:dn&&p(g.metalnessMap.channel),roughnessMapUv:vn&&p(g.roughnessMap.channel),anisotropyMapUv:Re&&p(g.anisotropyMap.channel),clearcoatMapUv:C&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(g.sheenRoughnessMap.channel),specularMapUv:K&&p(g.specularMap.channel),specularColorMapUv:fe&&p(g.specularColorMap.channel),specularIntensityMapUv:Ce&&p(g.specularIntensityMap.channel),transmissionMapUv:N&&p(g.transmissionMap.channel),thicknessMapUv:$&&p(g.thicknessMap.channel),alphaMapUv:ce&&p(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(tt||q),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!U.attributes.uv&&(te||ce),fog:!!A,useFog:g.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&tt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ge,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:te&&g.map.isVideoTexture===!0&&st.getTransfer(g.map.colorSpace)===ft,decodeVideoTextureEmissive:Ot&&g.emissiveMap.isVideoTexture===!0&&st.getTransfer(g.emissiveMap.colorSpace)===ft,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===$t,flipSided:g.side===xn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&g.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function y(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)_.push(L),_.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(d(_,g),m(_,g)),_.push(g.customProgramCacheKey),_.join()}function d(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function m(g,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function S(g){let _=f[g.type],L;if(_){let T=Ti[_];L=xp.clone(T.uniforms)}else L=g.uniforms;return L}function I(g,_){let L=u.get(_);return L!==void 0?++L.usedTimes:(L=new pv(n,_,g,s),c.push(L),u.set(_,L)),L}function M(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function v(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:S,acquireProgram:I,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:v}}function _v(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function yv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Op(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,x,y,d,m){let S=n[e];return S===void 0?(S={id:f.id,object:f,geometry:p,material:x,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:d,group:m},n[e]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=x,S.materialVariant=o(f),S.groupOrder=y,S.renderOrder=f.renderOrder,S.z=d,S.group=m),e++,S}function l(f,p,x,y,d,m,S){S.reversedDepth===!0&&(d=-d);let I=a(f,p,x,y,d,m);x.transmission>0?i.push(I):x.transparent===!0?s.push(I):t.push(I)}function c(f,p,x,y,d,m){let S=a(f,p,x,y,d,m);x.transmission>0?i.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function u(f,p){t.length>1&&t.sort(f||yv),i.length>1&&i.sort(p||Op),s.length>1&&s.sort(p||Op)}function h(){for(let f=e,p=n.length;f<p;f++){let x=n[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function vv(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Bp,n.set(i,[o])):s>=r.length?(o=new Bp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Sv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new He};break;case"SpotLight":t={position:new k,direction:new k,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Mv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var bv=0;function Tv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wv(n){let e=new Sv,t=Mv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Mt,o=new Mt;function a(c){let u=0,h=0,f=0,p=0,x=0,y=0,d=0,m=0,S=0,I=0,M=0,R=0,v=0,g=0,_=0,L=0;c.sort(Tv);for(let E=0,P=c.length;E<P;E++){let A=c[E],U=A.color,B=A.intensity,z=A.distance,F=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===us?F=A.shadow.map.texture:F=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=U.r*B,h+=U.g*B,f+=U.b*B;else if(A.isSunLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,Z=t.get(A);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[x]=Z,i.sunShadowMap[x]=F;let oe=V.getViewportCount();for(let ge=0;ge<oe;ge++)i.sunShadowMatrix[y+ge]=V.getMatrix(ge),i.sunShadowCascade[y+ge]=V._cascadeData[ge];y+=oe,x++}i.sun[p]=G,p++}else if(A.isDirectionalLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,Z=t.get(A);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=A.shadow.matrix,R++}i.directional[d]=G,d++}else if(A.isSpotLight){let G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(U).multiplyScalar(B),G.distance=z,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,i.spot[S]=G;let V=A.shadow;if(A.map&&(i.spotLightMap[_]=A.map,_++,V.updateMatrices(A),A.castShadow&&L++),i.spotLightMatrix[S]=V.matrix,A.castShadow){let Z=t.get(A);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.spotShadow[S]=Z,i.spotShadowMap[S]=F,g++}S++}else if(A.isRectAreaLight){let G=e.get(A);G.color.copy(U).multiplyScalar(B),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),i.rectArea[I]=G,I++}else if(A.isPointLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let V=A.shadow,Z=t.get(A);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=A.shadow.matrix,v++}i.point[m]=G,m++}else if(A.isHemisphereLight){let G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(B),G.groundColor.copy(A.groundColor).multiplyScalar(B),i.hemi[M]=G,M++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let T=i.hash;(T.sunLength!==p||T.directionalLength!==d||T.pointLength!==m||T.spotLength!==S||T.rectAreaLength!==I||T.hemiLength!==M||T.numSunShadows!==x||T.numDirectionalShadows!==R||T.numPointShadows!==v||T.numSpotShadows!==g||T.numSpotMaps!==_)&&(i.sun.length=p,i.directional.length=d,i.spot.length=S,i.rectArea.length=I,i.point.length=m,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+_-L,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=L,T.sunLength=p,T.directionalLength=d,T.pointLength=m,T.spotLength=S,T.rectAreaLength=I,T.hemiLength=M,T.numSunShadows=x,T.numDirectionalShadows=R,T.numPointShadows=v,T.numSpotShadows=g,T.numSpotMaps=_,i.version=bv++)}function l(c,u){let h=0,f=0,p=0,x=0,y=0,d=0,m=u.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let M=c[S];if(M.isSunLight){let R=i.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),f++}else if(M.isSpotLight){let R=i.spot[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let R=i.rectArea[y];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let R=i.hemi[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),d++}}}return{setup:a,setupView:l,state:i}}function zp(n){let e=new wv(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Av(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new zp(n),e.set(s,[a])):r>=o.length?(a=new zp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`,Cv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Iv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],kp=new Mt,sa=new k,Mu=new k;function Pv(n,e,t){let i=new ss,s=new Ge,r=new Ge,o=new gt,a=new Il,l=new Pl,c={},u=t.maxTextureSize,h={[cs]:xn,[xn]:cs,[$t]:$t},f=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Ev,fragmentShader:Rv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new kt;x.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ut(x,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let m=this.type;this.render=function(v,g,_){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||v.length===0)return;this.type===Dd&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yo);let L=n.getRenderTarget(),T=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Gs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let A=m!==this.type;A&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=v.length;U<B;U++){let z=v[U],F=z.shadow;if(F===void 0){Ye("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let G=F.getFrameExtents();s.multiply(G),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,F.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||A===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Hr){if(z.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new En(s.x,s.y,{format:us,type:jn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new ki(s.x,s.y,Mn),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=di,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=bt,F.map.depthTexture.magFilter=bt}else z.isPointLight?(F.map=new oa(s.x),F.map.depthTexture=new No(s.x,$n)):(F.map=new En(s.x,s.y),F.map.depthTexture=new ki(s.x,s.y,$n)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=di,this.type===Yo?(F.map.depthTexture.compareFunction=V?du:fu,F.map.depthTexture.minFilter=Kt,F.map.depthTexture.magFilter=Kt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=bt,F.map.depthTexture.magFilter=bt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Z=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,_);let oe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:_.layers;for(let ge=0;ge<Z;ge++){let Ke=F.getCamera(ge);if(z.isPointLight){let j=F.camera,he=F.matrix,Me=z.distance||j.far;Me!==j.far&&(j.far=Me,j.updateProjectionMatrix()),sa.setFromMatrixPosition(z.matrixWorld),j.position.copy(sa),Mu.copy(j.position),Mu.add(Cv[ge]),j.up.copy(Iv[ge]),j.lookAt(Mu),j.updateMatrixWorld(),he.makeTranslation(-sa.x,-sa.y,-sa.z),kp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),F._frustum.setFromProjectionMatrix(kp,j.coordinateSystem,j.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(F.map),n.clear());let j=F.getViewport(ge);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),P.viewport(o)}i=F.getFrustum(ge),M(g,_,Ke,z,oe,this.type)}F.isPointLightShadow!==!0&&this.type===Hr&&S(F,_),F.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(L,T,E)};function S(v,g){let _=e.update(y);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new En(s.x,s.y,{format:us,type:jn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(g,null,_,f,y,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(g,null,_,p,y,null)}function I(v,g,_,L){let T=null,E=_.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(E!==void 0)T=E;else if(T=_.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let P=T.uuid,A=g.uuid,U=c[P];U===void 0&&(U={},c[P]=U);let B=U[A];B===void 0&&(B=T.clone(),U[A]=B,g.addEventListener("dispose",R)),T=B}if(T.visible=g.visible,T.wireframe=g.wireframe,L===Hr?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:h[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=n.properties.get(T);P.light=_}return T}function M(v,g,_,L,T,E){if(v.visible===!1)return;if(v.layers.test(T)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&E===Hr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,v.matrixWorld);let U=e.update(v),B=v.material;if(Array.isArray(B)){let z=U.groups;for(let F=0,G=z.length;F<G;F++){let V=z[F],Z=B[V.materialIndex];if(Z&&Z.visible){let oe=I(v,Z,L,E);v.onBeforeShadow(n,v,g,_,U,oe,V),n.renderBufferDirect(_,null,U,oe,v,V),v.onAfterShadow(n,v,g,_,U,oe,V)}}}else if(B.visible){let z=I(v,B,L,E);v.onBeforeShadow(n,v,g,_,U,z,null),n.renderBufferDirect(_,null,U,z,v,null),v.onAfterShadow(n,v,g,_,U,z,null)}}let A=v.children;for(let U=0,B=A.length;U<B;U++)M(A[U],g,_,L,T,E)}function R(v){v.target.removeEventListener("dispose",R);for(let _ in c){let L=c[_],T=v.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function Lv(n,e){function t(){let N=!1,$=new gt,se=null,ce=new gt(0,0,0,0);return{setMask:function(_e){se!==_e&&!N&&(n.colorMask(_e,_e,_e,_e),se=_e)},setLocked:function(_e){N=_e},setClear:function(_e,ve,Xe,re,je){je===!0&&(_e*=re,ve*=re,Xe*=re),$.set(_e,ve,Xe,re),ce.equals($)===!1&&(n.clearColor(_e,ve,Xe,re),ce.copy($))},reset:function(){N=!1,se=null,ce.set(-1,0,0,0)}}}function i(){let N=!1,$=!1,se=null,ce=null,_e=null;return{setReversed:function(ve){if($!==ve){let Xe=e.get("EXT_clip_control");ve?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),$=ve;let re=_e;_e=null,this.setClear(re)}},getReversed:function(){return $},setTest:function(ve){ve?ae(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(ve){se!==ve&&!N&&(n.depthMask(ve),se=ve)},setFunc:function(ve){if($&&(ve=fp[ve]),ce!==ve){switch(ve){case dl:n.depthFunc(n.NEVER);break;case pl:n.depthFunc(n.ALWAYS);break;case ml:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case gl:n.depthFunc(n.EQUAL);break;case xl:n.depthFunc(n.GEQUAL);break;case _l:n.depthFunc(n.GREATER);break;case yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=ve}},setLocked:function(ve){N=ve},setClear:function(ve){_e!==ve&&(_e=ve,$&&(ve=1-ve),n.clearDepth(ve))},reset:function(){N=!1,se=null,ce=null,_e=null,$=!1}}}function s(){let N=!1,$=null,se=null,ce=null,_e=null,ve=null,Xe=null,re=null,je=null;return{setTest:function(Ue){N||(Ue?ae(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(Ue){$!==Ue&&!N&&(n.stencilMask(Ue),$=Ue)},setFunc:function(Ue,Se,Qe){(se!==Ue||ce!==Se||_e!==Qe)&&(n.stencilFunc(Ue,Se,Qe),se=Ue,ce=Se,_e=Qe)},setOp:function(Ue,Se,Qe){(ve!==Ue||Xe!==Se||re!==Qe)&&(n.stencilOp(Ue,Se,Qe),ve=Ue,Xe=Se,re=Qe)},setLocked:function(Ue){N=Ue},setClear:function(Ue){je!==Ue&&(n.clearStencil(Ue),je=Ue)},reset:function(){N=!1,$=null,se=null,ce=null,_e=null,ve=null,Xe=null,re=null,je=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,x=[],y=null,d=!1,m=null,S=null,I=null,M=null,R=null,v=null,g=null,_=new He(0,0,0),L=0,T=!1,E=null,P=null,A=null,U=null,B=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=G>=2);let Z=null,oe={},ge=n.getParameter(n.SCISSOR_BOX),Ke=n.getParameter(n.VIEWPORT),j=new gt().fromArray(ge),he=new gt().fromArray(Ke);function Me(N,$,se,ce){let _e=new Uint8Array(4),ve=n.createTexture();n.bindTexture(N,ve),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<se;Xe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D($+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return ve}let Ne={};Ne[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Ne[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ne[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(Rr),tt(!1),Tn(Xh),ae(n.CULL_FACE),$e(Gs);function ae(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function ke(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Be(N,$){return N===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===$&&f[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),f[n.DRAW_FRAMEBUFFER]=$,f[n.READ_FRAMEBUFFER]=$,!0):f[N]===$?!1:(n.bindFramebuffer(N,$),f[N]=$,!0)}function te(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),f[N]||null}function be(N,$){let se=x,ce=!1;if(N){se=p.get($),se===void 0&&(se=[],p.set($,se));let _e=N.textures;if(se.length!==_e.length||se[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,Xe=_e.length;ve<Xe;ve++)se[ve]=n.COLOR_ATTACHMENT0+ve;se.length=_e.length,ce=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,ce=!0);ce&&n.drawBuffers(se)}function Fe(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let ye={[Vs]:n.FUNC_ADD,[Ud]:n.FUNC_SUBTRACT,[Fd]:n.FUNC_REVERSE_SUBTRACT};ye[Od]=n.MIN,ye[Bd]=n.MAX;let Le={[zd]:n.ZERO,[kd]:n.ONE,[Gd]:n.SRC_COLOR,[Zh]:n.SRC_ALPHA,[Yd]:n.SRC_ALPHA_SATURATE,[Xd]:n.DST_COLOR,[Hd]:n.DST_ALPHA,[Vd]:n.ONE_MINUS_SRC_COLOR,[Jh]:n.ONE_MINUS_SRC_ALPHA,[qd]:n.ONE_MINUS_DST_COLOR,[Wd]:n.ONE_MINUS_DST_ALPHA,[Zd]:n.CONSTANT_COLOR,[Jd]:n.ONE_MINUS_CONSTANT_COLOR,[Kd]:n.CONSTANT_ALPHA,[$d]:n.ONE_MINUS_CONSTANT_ALPHA};function $e(N,$,se,ce,_e,ve,Xe,re,je,Ue){if(N===Gs){d===!0&&(ke(n.BLEND),d=!1);return}if(d===!1&&(ae(n.BLEND),d=!0),N!==Nd){if(N!==m||Ue!==T){if((S!==Vs||R!==Vs)&&(n.blendEquation(n.FUNC_ADD),S=Vs,R=Vs),Ue)switch(N){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case It:n.blendFunc(n.ONE,n.ONE);break;case qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:We("WebGLState: Invalid blending: ",N);break}else switch(N){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case It:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qh:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",N);break}I=null,M=null,v=null,g=null,_.set(0,0,0),L=0,m=N,T=Ue}return}_e=_e||$,ve=ve||se,Xe=Xe||ce,($!==S||_e!==R)&&(n.blendEquationSeparate(ye[$],ye[_e]),S=$,R=_e),(se!==I||ce!==M||ve!==v||Xe!==g)&&(n.blendFuncSeparate(Le[se],Le[ce],Le[ve],Le[Xe]),I=se,M=ce,v=ve,g=Xe),(re.equals(_)===!1||je!==L)&&(n.blendColor(re.r,re.g,re.b,je),_.copy(re),L=je),m=N,T=!1}function at(N,$){N.side===$t?ke(n.CULL_FACE):ae(n.CULL_FACE);let se=N.side===xn;$&&(se=!se),tt(se),N.blending===Wr&&N.transparent===!1?$e(Gs):$e(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ce=N.stencilWrite;a.setTest(ce),ce&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),dn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(N){E!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),E=N)}function Tn(N){N!==Pd?(ae(n.CULL_FACE),N!==P&&(N===Xh?n.cullFace(n.BACK):N===Ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),P=N}function Ot(N){N!==A&&(F&&n.lineWidth(N),A=N)}function dn(N,$,se){N?(ae(n.POLYGON_OFFSET_FILL),(U!==$||B!==se)&&(U=$,B=se,o.getReversed()&&($=-$,se=-se),n.polygonOffset($,se))):ke(n.POLYGON_OFFSET_FILL)}function vn(N){N?ae(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function q(N){N===void 0&&(N=n.TEXTURE0+z-1),Z!==N&&(n.activeTexture(N),Z=N)}function D(N,$,se){se===void 0&&(Z===null?se=n.TEXTURE0+z-1:se=Z);let ce=oe[se];ce===void 0&&(ce={type:void 0,texture:void 0},oe[se]=ce),(ce.type!==N||ce.texture!==$)&&(Z!==se&&(n.activeTexture(se),Z=se),n.bindTexture(N,$||Ne[N]),ce.type=N,ce.texture=$)}function ue(){let N=oe[Z];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function de(){try{n.compressedTexImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function xe(){try{n.compressedTexImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function Q(){try{n.texSubImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function Ve(){try{n.texSubImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function Ae(){try{n.compressedTexSubImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){We("WebGLState:",N)}}function b(){try{n.texStorage3D(...arguments)}catch(N){We("WebGLState:",N)}}function H(){try{n.texImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function ie(){try{n.texImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function ee(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function le(N,$){h[N]!==$&&(n.pixelStorei(N,$),h[N]=$)}function ne(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function J(N){he.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),he.copy(N))}function K(N,$){let se=c.get($);se===void 0&&(se=new WeakMap,c.set($,se));let ce=se.get(N);ce===void 0&&(ce=n.getUniformBlockIndex($,N.name),n.uniformBlockBinding($,ce,ce),se.set(N,ce))}function fe(N,$,se){let _e=c.get($).get(N);l[_e]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,_e,se),l[_e]=se)}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,oe={},f={},l={},p=new WeakMap,x=[],y=null,d=!1,m=null,S=null,I=null,M=null,R=null,v=null,g=null,_=new He(0,0,0),L=0,T=!1,E=null,P=null,A=null,U=null,B=null,j.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:ke,bindFramebuffer:Be,getBoundFramebuffer:te,drawBuffers:be,useProgram:Fe,setBlending:$e,setMaterial:at,setFlipSided:tt,setCullFace:Tn,setLineWidth:Ot,setPolygonOffset:dn,setScissorTest:vn,activeTexture:q,bindTexture:D,unbindTexture:ue,compressedTexImage2D:de,compressedTexImage3D:xe,texImage2D:H,texImage3D:ie,pixelStorei:le,getParameter:ee,updateUBOMapping:K,uniformBlockBinding:fe,texStorage2D:C,texStorage3D:b,texSubImage2D:Q,texSubImage3D:Ve,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Re,scissor:ne,viewport:J,reset:Ce}}function Dv(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,u=new WeakMap,h=new Set,f,p=new WeakMap,x=new Set,y=new FinalizationRegistry(C=>x.delete(C)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return d?new OffscreenCanvas(C,b):Ir("canvas")}function S(C,b,H){let ie=1,ee=Re(C);if((ee.width>H||ee.height>H)&&(ie=H/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let le=Math.floor(ie*ee.width),ne=Math.floor(ie*ee.height);f===void 0&&(f=m(le,ne));let J=b?m(le,ne):f;return J.width=le,J.height=ne,J.getContext("2d").drawImage(C,0,0,le,ne),Ye("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+ne+")."),J}else return"data"in C&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function I(C){return C.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,b,H,ie,ee,le=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ne;ie&&(ne=e.get("EXT_texture_norm16"),ne||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8),H===n.UNSIGNED_SHORT&&ne&&(J=ne.R16_EXT),H===n.SHORT&&ne&&(J=ne.R16_SNORM_EXT)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),b===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8),H===n.UNSIGNED_SHORT&&ne&&(J=ne.RG16_EXT),H===n.SHORT&&ne&&(J=ne.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),b===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),b===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),b===n.RGB&&(H===n.UNSIGNED_SHORT&&ne&&(J=ne.RGB16_EXT),H===n.SHORT&&ne&&(J=ne.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),b===n.RGBA){let K=le?Eo:st.getTransfer(ee);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=K===ft?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ne&&(J=ne.RGBA16_EXT),H===n.SHORT&&ne&&(J=ne.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function g(C,b){let H;return C?b===null||b===$n||b===Hs?H=n.DEPTH24_STENCIL8:b===Mn?H=n.DEPTH32F_STENCIL8:b===Xr&&(H=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$n||b===Hs?H=n.DEPTH_COMPONENT24:b===Mn?H=n.DEPTH_COMPONENT32F:b===Xr&&(H=n.DEPTH_COMPONENT16),H}function _(C,b){return I(C)===!0||C.isFramebufferTexture&&C.minFilter!==bt&&C.minFilter!==Kt?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function L(C){let b=new WeakRef(C);i.get(C).__ref=b,x.add(b),y.register(C,b,b)}function T(C){let b=i.get(C).__ref;b!==void 0&&(x.delete(b),y.unregister(b))}function E(C){A(C.target)}function P(C){U(C.target)}function A(C){C.removeEventListener("dispose",E),T(C),z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function U(C){C.removeEventListener("dispose",P),T(C),G(C)}function B(){for(let C of x){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):A(b))}x.clear(),h.clear()}function z(C){let b=i.get(C);if(b.__webglInit===void 0)return;let H=C.source,ie=p.get(H);if(ie){let ee=ie[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&F(C),Object.keys(ie).length===0&&p.delete(H)}i.remove(C)}function F(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let H=C.source,ie=p.get(H);delete ie[b.__cacheKey],o.memory.textures--}function G(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&A(H),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let le=0;le<b.__webglFramebuffer[ee].length;le++)n.deleteFramebuffer(b.__webglFramebuffer[ee][le]);else n.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)n.deleteFramebuffer(b.__webglFramebuffer[ee]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ie=C.textures;for(let ee=0,le=ie.length;ee<le;ee++){let ne=i.get(ie[ee]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(ie[ee])}i.remove(C)}let V=0;function Z(){V=0}function oe(){return V}function ge(C){V=C}function Ke(){let C=V;return C>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function j(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function he(C,b){let H=i.get(C);if(C.isVideoTexture&&Ve(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let ie=C.image;if(ie===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{$e(H,C,b);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function Me(C,b){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){$e(H,C,b);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function Ne(C,b){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){$e(H,C,b);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function ae(C,b){let H=i.get(C);if(C.version>0&&H.__version!==C.version){at(H,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}let ke={[Us]:n.REPEAT,[ui]:n.CLAMP_TO_EDGE,[vl]:n.MIRRORED_REPEAT},Be={[bt]:n.NEAREST,[Hl]:n.NEAREST_MIPMAP_NEAREST,[su]:n.NEAREST_MIPMAP_LINEAR,[Kt]:n.LINEAR,[ep]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},te={[sp]:n.NEVER,[pu]:n.ALWAYS,[rp]:n.LESS,[fu]:n.LEQUAL,[op]:n.EQUAL,[du]:n.GEQUAL,[ap]:n.GREATER,[lp]:n.NOTEQUAL};function be(C,b){let H=b.magFilter,ie=b.minFilter;if(b.type===Mn&&b.format!==di&&b.format!==Mi&&e.has("OES_texture_float_linear")===!1&&((H!==bt||ie!==bt&&ie!==Hl)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=bt,ie=ie!==bt&&ie!==Kt&&b.mipmaps.length>0?Hl:bt),n.texParameteri(C,n.TEXTURE_WRAP_S,ke[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ke[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ke[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Be[H]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Be[ie]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===bt||b.minFilter!==su&&b.minFilter!==Vi||b.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Fe(C,b){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",E),L(b));let ie=b.source,ee=p.get(ie);ee===void 0&&(ee={},p.set(ie,ee));let le=j(b);if(le!==C.__cacheKey){ee[le]===void 0&&(ee[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ee[le].usedTimes++;let ne=ee[C.__cacheKey];ne!==void 0&&(ee[C.__cacheKey].usedTimes--,ne.usedTimes===0&&F(b)),C.__cacheKey=le,C.__webglTexture=ee[le].texture}return H}function ye(C,b,H){return Math.floor(Math.floor(C/H)/b)}function Le(C,b,H,ie){let le=C.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,H,ie,b.data);else{le.sort((Ce,N)=>Ce.start-N.start);let ne=0;for(let Ce=1;Ce<le.length;Ce++){let N=le[ne],$=le[Ce],se=N.start+N.count,ce=ye($.start,b.width,4),_e=ye(N.start,b.width,4);$.start<=se+1&&ce===_e&&ye($.start+$.count-1,b.width,4)===ce?N.count=Math.max(N.count,$.start+$.count-N.start):(++ne,le[ne]=$)}le.length=ne+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Ce=0,N=le.length;Ce<N;Ce++){let $=le[Ce],se=Math.floor($.start/4),ce=Math.ceil($.count/4),_e=se%b.width,ve=Math.floor(se/b.width),Xe=ce,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(n.TEXTURE_2D,0,_e,ve,Xe,re,H,ie,b.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function $e(C,b,H){let ie=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=n.TEXTURE_3D);let ee=Fe(C,b),le=b.source;t.bindTexture(ie,C.__webglTexture,n.TEXTURE0+H);let ne=i.get(le);if(le.version!==ne.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let re=st.getPrimaries(st.workingColorSpace),je=b.colorSpace===Hi?null:st.getPrimaries(b.colorSpace),Ue=b.colorSpace===Hi||re===je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let K=S(b.image,!1,s.maxTextureSize);K=Ae(b,K);let fe=r.convert(b.format,b.colorSpace),Ce=r.convert(b.type),N=v(b.internalFormat,fe,Ce,b.normalized,b.colorSpace,b.isVideoTexture);be(ie,b);let $,se=b.mipmaps,ce=b.isVideoTexture!==!0,_e=ne.__version===void 0||ee===!0,ve=le.dataReady,Xe=_(b,K);if(b.isDepthTexture)N=g(b.format===Mi,b.type),_e&&(ce?t.texStorage2D(n.TEXTURE_2D,1,N,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,N,K.width,K.height,0,fe,Ce,null));else if(b.isDataTexture)if(se.length>0){ce&&_e&&t.texStorage2D(n.TEXTURE_2D,Xe,N,se[0].width,se[0].height);for(let re=0,je=se.length;re<je;re++)$=se[re],ce?ve&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,fe,Ce,$.data):t.texImage2D(n.TEXTURE_2D,re,N,$.width,$.height,0,fe,Ce,$.data);b.generateMipmaps=!1}else ce?(_e&&t.texStorage2D(n.TEXTURE_2D,Xe,N,K.width,K.height),ve&&Le(b,K,fe,Ce)):t.texImage2D(n.TEXTURE_2D,0,N,K.width,K.height,0,fe,Ce,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ce&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,N,se[0].width,se[0].height,K.depth);for(let re=0,je=se.length;re<je;re++)if($=se[re],b.format!==Qn)if(fe!==null)if(ce){if(ve)if(b.layerUpdates.size>0){let Ue=vu($.width,$.height,b.format,b.type);for(let Se of b.layerUpdates){let Qe=$.data.subarray(Se*Ue/$.data.BYTES_PER_ELEMENT,(Se+1)*Ue/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Se,$.width,$.height,1,fe,Qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,K.depth,fe,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,N,$.width,$.height,K.depth,0,$.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,K.depth,fe,Ce,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,N,$.width,$.height,K.depth,0,fe,Ce,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ce&&_e&&t.texStorage2D(n.TEXTURE_2D,Xe,N,se[0].width,se[0].height);for(let re=0,je=se.length;re<je;re++)$=se[re],b.format!==Qn?fe!==null?ce?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,fe,$.data):t.compressedTexImage2D(n.TEXTURE_2D,re,N,$.width,$.height,0,$.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?ve&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,fe,Ce,$.data):t.texImage2D(n.TEXTURE_2D,re,N,$.width,$.height,0,fe,Ce,$.data)}else if(b.isDataArrayTexture)if(ce){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,N,K.width,K.height,K.depth),ve)if(b.layerUpdates.size>0){let re=vu(K.width,K.height,b.format,b.type);for(let je of b.layerUpdates){let Ue=K.data.subarray(je*re/K.data.BYTES_PER_ELEMENT,(je+1)*re/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,je,K.width,K.height,1,fe,Ce,Ue)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,fe,Ce,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,fe,Ce,K.data);else if(b.isData3DTexture)ce?(_e&&t.texStorage3D(n.TEXTURE_3D,Xe,N,K.width,K.height,K.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,fe,Ce,K.data)):t.texImage3D(n.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,fe,Ce,K.data);else if(b.isFramebufferTexture){if(_e)if(ce)t.texStorage2D(n.TEXTURE_2D,Xe,N,K.width,K.height);else{let re=K.width,je=K.height;for(let Ue=0;Ue<Xe;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,N,re,je,0,fe,Ce,null),re>>=1,je>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==re){re.appendChild(K),h.add(b),re.onpaint=Qe=>{let Dt=Qe.changedElements;for(let Gn of h)Dt.includes(Gn.image)&&(Gn.needsUpdate=!0)},re.requestPaint();return}let je;try{je=re.getElementImageDefaultSize(K)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;re.requestPaint();return}let Ue=Math.ceil(je.width),Se=Math.ceil(je.height);if(Ue===0||Se===0)return;(_e||C.__width!==Ue||C.__height!==Se)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ue,Se,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ue,C.__height=Se),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Ue,height:Se}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(ce&&_e){let re=Re(se[0]);t.texStorage2D(n.TEXTURE_2D,Xe,N,re.width,re.height)}for(let re=0,je=se.length;re<je;re++)$=se[re],ce?ve&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,fe,Ce,$):t.texImage2D(n.TEXTURE_2D,re,N,fe,Ce,$);b.generateMipmaps=!1}else if(ce){if(_e){let re=Re(K);t.texStorage2D(n.TEXTURE_2D,Xe,N,re.width,re.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ce,K)}else t.texImage2D(n.TEXTURE_2D,0,N,fe,Ce,K);I(b)&&b.mipmapsAutoUpdate===!0&&M(ie),ne.__version=le.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function at(C,b,H){if(b.image.length!==6)return;let ie=Fe(C,b),ee=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let le=i.get(ee);if(ee.version!==le.__version||ie===!0){t.activeTexture(n.TEXTURE0+H);let ne=st.getPrimaries(st.workingColorSpace),J=b.colorSpace===Hi?null:st.getPrimaries(b.colorSpace),K=b.colorSpace===Hi||ne===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let fe=b.isCompressedTexture||b.image[0].isCompressedTexture,Ce=b.image[0]&&b.image[0].isDataTexture,N=[];for(let Se=0;Se<6;Se++)!fe&&!Ce?N[Se]=S(b.image[Se],!0,s.maxCubemapSize):N[Se]=Ce?b.image[Se].image:b.image[Se],N[Se]=Ae(b,N[Se]);let $=N[0],se=r.convert(b.format,b.colorSpace),ce=r.convert(b.type),_e=v(b.internalFormat,se,ce,b.normalized,b.colorSpace),ve=b.isVideoTexture!==!0,Xe=le.__version===void 0||ie===!0,re=ee.dataReady,je=_(b,$);be(n.TEXTURE_CUBE_MAP,b);let Ue;if(b.isDepthTexture){if(_e=g(b.format===Mi,b.type),Xe)if(ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,$.width,$.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,$.width,$.height,0,se,ce,null)}else if(fe){ve&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,je,_e,$.width,$.height);for(let Se=0;Se<6;Se++){Ue=N[Se].mipmaps;for(let Qe=0;Qe<Ue.length;Qe++){let Dt=Ue[Qe];b.format!==Qn?se!==null?ve?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe,0,0,Dt.width,Dt.height,se,Dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe,_e,Dt.width,Dt.height,0,Dt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe,0,0,Dt.width,Dt.height,se,ce,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe,_e,Dt.width,Dt.height,0,se,ce,Dt.data)}}}else{if(Ue=b.mipmaps,ve&&Xe){Ue.length>0&&je++;let Se=Re(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,je,_e,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ce){ve?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,N[Se].width,N[Se].height,se,ce,N[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,N[Se].width,N[Se].height,0,se,ce,N[Se].data);for(let Qe=0;Qe<Ue.length;Qe++){let Gn=Ue[Qe].image[Se].image;ve?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe+1,0,0,Gn.width,Gn.height,se,ce,Gn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe+1,_e,Gn.width,Gn.height,0,se,ce,Gn.data)}}else{ve?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,se,ce,N[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,se,ce,N[Se]);for(let Qe=0;Qe<Ue.length;Qe++){let Dt=Ue[Qe];ve?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe+1,0,0,se,ce,Dt.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe+1,_e,se,ce,Dt.image[Se])}}}I(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),le.__version=ee.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function tt(C,b,H,ie,ee,le){let ne=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=v(H.internalFormat,ne,J,H.normalized,H.colorSpace),fe=i.get(b),Ce=i.get(H);if(Ce.__renderTarget=b,!fe.__hasExternalTextures){let N=Math.max(1,b.width>>le),$=Math.max(1,b.height>>le);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,K,N,$,b.depth,0,ne,J,null):t.texImage2D(ee,le,K,N,$,0,ne,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Q(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,Ce.__webglTexture,0,xe(b)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,Ce.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tn(C,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let ie=b.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,le=g(b.stencilBuffer,ee),ne=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Q(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe(b),le,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe(b),le,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,le,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,C)}else{let ie=b.textures;for(let ee=0;ee<ie.length;ee++){let le=ie[ee],ne=r.convert(le.format,le.colorSpace),J=r.convert(le.type),K=v(le.internalFormat,ne,J,le.normalized,le.colorSpace);Q(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe(b),K,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe(b),K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(C,b,H){let ie=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(b.depthTexture);ee.__renderTarget=b;let le=ie?b.depthTexture.image[0]:b.depthTexture.image;(!ee.__webglTexture||le.width!==b.width||le.height!==b.height)&&(le.width=b.width,le.height=b.height,b.depthTexture.needsUpdate=!0),ie?ae(b.depthTexture,0):he(b.depthTexture,0);let ne=ee.__webglTexture,J=xe(b),K=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,fe=b.depthTexture.format===Mi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===di)Q(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,K,ne,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,fe,K,ne,0);else if(b.depthTexture.format===Mi)Q(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,K,ne,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,fe,K,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(C){let b=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ie=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=ie}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let ie=0;ie<6;ie++)Ot(b.__webglFramebuffer[ie],C,ie);else C.texture.mipmaps.length>0?Ot(b.__webglFramebuffer[0],C,0):Ot(b.__webglFramebuffer,C,0);else if(H){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=n.createRenderbuffer(),Tn(b.__webglDepthbuffer[ie],C,!1);else{let ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,le)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Tn(b.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vn(C,b,H){let ie=i.get(C);b!==void 0&&tt(ie.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&dn(C)}function q(C){let b=C.texture,H=i.get(C),ie=i.get(b);C.addEventListener("dispose",P),L(C);let ee=C.textures,le=C.isWebGLCubeRenderTarget===!0,ne=ee.length>1;if(ne||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=b.version,o.memory.textures++),le){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<b.mipmaps.length;K++)H.__webglFramebuffer[J][K]=n.createFramebuffer()}else H.__webglFramebuffer[J]=n.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)H.__webglFramebuffer[J]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ne)for(let J=0,K=ee.length;J<K;J++){let fe=i.get(ee[J]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Q(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let K=ee[J];H.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let fe=r.convert(K.format,K.colorSpace),Ce=r.convert(K.type),N=v(K.internalFormat,fe,Ce,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),$=xe(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,H.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Tn(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),be(n.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)tt(H.__webglFramebuffer[J][K],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else tt(H.__webglFramebuffer[J],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);I(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let J=0,K=ee.length;J<K;J++){let fe=ee[J],Ce=i.get(fe),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Ce.__webglTexture),be(N,fe),tt(H.__webglFramebuffer,C,fe,n.COLOR_ATTACHMENT0+J,N,0),I(fe)&&M(N)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),be(J,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)tt(H.__webglFramebuffer[K],C,b,n.COLOR_ATTACHMENT0,J,K);else tt(H.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,J,0);I(b)?M(J):b.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&dn(C)}function D(C){let b=C.textures;for(let H=0,ie=b.length;H<ie;H++){let ee=b[H];if(I(ee)&&ee.mipmapsAutoUpdate===!0){let le=R(C),ne=i.get(ee).__webglTexture;t.bindTexture(le,ne),M(le),t.unbindTexture()}}}let ue=[];function de(C){if(C.samples>0){if(Q(C)===!1){let b=C.textures,H=C.width,ie=C.height,ee=n.COLOR_BUFFER_BIT,le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=i.get(C),J=b.length>1;if(J)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ne.__webglColorRenderbuffer[fe]);let Ce=i.get(b[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ce,0)}n.blitFramebuffer(0,0,H,ie,0,0,H,ie,ee,n.NEAREST),l===!0&&(ue.length=0,ue.push(n.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ue.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ne.__webglColorRenderbuffer[fe]);let Ce=i.get(b[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,Ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function xe(C){return Math.min(s.maxSamples,C.samples)}function Q(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ve(C){let b=o.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function Ae(C,b){let H=C.colorSpace,ie=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ao&&H!==Hi&&(st.getTransfer(H)===ft?(ie!==Qn||ee!==Sn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",H)),b}function Re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ke,this.resetTextureUnits=Z,this.getTextureUnits=oe,this.setTextureUnits=ge,this.setTexture2D=he,this.setTexture2DArray=Me,this.setTexture3D=Ne,this.setTextureCube=ae,this.rebindTextures=vn,this.setupRenderTarget=q,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Q,this.dispose=B}function Nv(n,e){function t(i,s=Hi){let r,o=st.getTransfer(s);if(i===Sn)return n.UNSIGNED_BYTE;if(i===Xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===au)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ru)return n.BYTE;if(i===ou)return n.SHORT;if(i===Xr)return n.UNSIGNED_SHORT;if(i===Wl)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===jn)return n.HALF_FLOAT;if(i===cu)return n.ALPHA;if(i===hu)return n.RGB;if(i===Qn)return n.RGBA;if(i===di)return n.DEPTH_COMPONENT;if(i===Mi)return n.DEPTH_STENCIL;if(i===uu)return n.RED;if(i===Yl)return n.RED_INTEGER;if(i===us)return n.RG;if(i===Zl)return n.RG_INTEGER;if(i===Jl)return n.RGBA_INTEGER;if(i===$o||i===jo||i===Qo||i===ea)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kl||i===$l||i===jl||i===Ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ec||i===tc||i===nc||i===ic||i===sc||i===ta||i===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ec||i===tc)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ic)return r.COMPRESSED_R11_EAC;if(i===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ta)return r.COMPRESSED_RG11_EAC;if(i===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===_c||i===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vc||i===Sc||i===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===vc)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bc||i===Tc||i===na||i===wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new vi({vertexShader:Uv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Ct(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends pi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,x=null,y=typeof XRWebGLBinding<"u",d=new Iu,m={},S=t.getContextAttributes(),I=null,M=null,R=[],v=[],g=new Ge,_=null,L=null,T=new qt;T.viewport=new gt;let E=new qt;E.viewport=new gt;let P=[T,E],A=new Vl,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=R[j];return he===void 0&&(he=new Dr,R[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=R[j];return he===void 0&&(he=new Dr,R[j]=he),he.getGripSpace()},this.getHand=function(j){let he=R[j];return he===void 0&&(he=new Dr,R[j]=he),he.getHandSpace()};function z(j){let he=v.indexOf(j.inputSource);if(he===-1)return;let Me=R[he];Me!==void 0&&(Me.update(j.inputSource,j.frame,c||o),Me.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let j=0;j<R.length;j++){let he=v[j];he!==null&&(v[j]=null,R[j].disconnect(he))}U=null,B=null,d.reset();for(let j in m)delete m[j];if(e.setRenderTarget(I),p=null,f=null,h=null,s=null,M=null,Ke.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(g.width,g.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ne=null,ae=null;S.depth&&(ae=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=S.stencil?Mi:di,Ne=S.stencil?Hs:$n);let ke={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new En(f.textureWidth,f.textureHeight,{format:Qn,type:Sn,depthTexture:new ki(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new En(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ke.setContext(s),Ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function G(j){for(let he=0;he<j.removed.length;he++){let Me=j.removed[he],Ne=v.indexOf(Me);Ne>=0&&(v[Ne]=null,R[Ne].disconnect(Me))}for(let he=0;he<j.added.length;he++){let Me=j.added[he],Ne=v.indexOf(Me);if(Ne===-1){for(let ke=0;ke<R.length;ke++)if(ke>=v.length){v.push(Me),Ne=ke;break}else if(v[ke]===null){v[ke]=Me,Ne=ke;break}if(Ne===-1)break}let ae=R[Ne];ae&&ae.connect(Me)}}function V(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let he=j.near,Me=j.far;d.texture!==null&&(d.depthNear>0&&(he=d.depthNear),d.depthFar>0&&(Me=d.depthFar)),A.near=E.near=T.near=he,A.far=E.far=T.far=Me,(U!==A.near||B!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),U=A.near,B=A.far),A.layers.mask=j.layers.mask|6,T.layers.mask=A.layers.mask&-5,E.layers.mask=A.layers.mask&-3;let Ne=j.parent,ae=A.cameras;V(A,Ne);for(let ke=0;ke<ae.length;ke++)V(ae[ke],Ne);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,A,Ne)};function Z(j,he,Me){Me===null?j.matrix.copy(he.matrixWorld):(j.matrix.copy(Me.matrixWorld),j.matrix.invert(),j.matrix.multiply(he.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ml*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(A)},this.getCameraTexture=function(j){return m[j]};let oe=null;function ge(j,he){if(u=he.getViewerPose(c||o),x=he,u!==null){let Me=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ne=!1;Me.length!==A.cameras.length&&(A.cameras.length=0,Ne=!0);for(let te=0;te<Me.length;te++){let be=Me[te],Fe=null;if(p!==null)Fe=p.getViewport(be);else{let Le=h.getViewSubImage(f,be);Fe=Le.viewport,te===0&&(e.setRenderTargetTextures(M,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(M))}let ye=P[te];ye===void 0&&(ye=new qt,ye.layers.enable(te),ye.viewport=new gt,P[te]=ye),ye.matrix.fromArray(be.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(be.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),te===0&&(A.matrix.copy(ye.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Ne===!0&&A.cameras.push(ye)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let te=h.getDepthInformation(Me[0]);te&&te.isValid&&te.texture&&d.init(te,s.renderState)}if(ae&&ae.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let te=0;te<Me.length;te++){let be=Me[te].camera;if(be){let Fe=m[be];Fe||(Fe=new Uo,m[be]=Fe);let ye=h.getCameraImage(be);Fe.sourceTexture=ye}}}}for(let Me=0;Me<R.length;Me++){let Ne=v[Me],ae=R[Me];Ne!==null&&ae!==void 0&&ae.update(Ne,he,c||o)}oe&&oe(j,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),x=null}let Ke=new Gp;Ke.setAnimationLoop(ge),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}},Ov=new Mt,$p=new Je;$p.set(-1,0,0,0,1,0,0,0,1);function Bv(n,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,xu(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,S,I,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),h(d,m)):m.isMeshPhongMaterial?(r(d,m),u(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),x(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),y(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,S,I):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===xn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===xn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let S=e.get(m),I=S.envMap,M=S.envMapRotation;I&&(d.envMap.value=I,d.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(M)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply($p),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,S,I){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*S,d.scale.value=I*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,S){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,m){m.matcap&&(d.matcap.value=m.matcap)}function y(d,m){let S=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zv(n,e,t,i){let s={},r={};function o(S,I){let M=I.program;i.uniformBlockBinding(S,M,s[S.id])}function a(S,I){let M=s[S.id];M===void 0&&(x(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",d));let R=I.program;i.updateUBOMapping(S,R);let v=e.render.frame;r[S.id]!==v&&(c(S),r[S.id]=v)}function l(S){let I=n.createBuffer(),M=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function c(S){let I=s[S.id],M=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let v=0,g=M.length;v<g;v++){let _=M[v];if(Array.isArray(_))for(let L=0,T=_.length;L<T;L++)u(_[L],v,L,R);else u(_,v,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,I,M,R){if(f(S,I,M,R)===!0){let v=S.__offset,g=S.value;if(Array.isArray(g)){let _=0;for(let L=0;L<g.length;L++){let T=g[L],E=y(T,!0);h(T,S.__data,_),_+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,S.__data)}}function h(S,I,M){typeof S=="number"||typeof S=="boolean"?I[M]=S:S.isMatrix3?(I[M]=S.elements[0],I[M+1]=S.elements[1],I[M+2]=S.elements[2],I[M+3]=0,I[M+4]=S.elements[3],I[M+5]=S.elements[4],I[M+6]=S.elements[5],I[M+7]=0,I[M+8]=S.elements[6],I[M+9]=S.elements[7],I[M+10]=S.elements[8],I[M+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-M),M):S.toArray(I,M)}function f(S,I,M,R){let v=S.value,g=I+"_"+M;if(Array.isArray(v)){R[g]===void 0&&(R[g]=[]);let _=R[g],L=!1;for(let T=0;T<v.length;T++)p(v[T],_,T)===!0&&(L=!0);return L}return p(v,R,g)}function p(S,I,M){if(I[M]===void 0)return typeof S=="number"||typeof S=="boolean"?I[M]=S:ArrayBuffer.isView(S)?I[M]=S.slice():I[M]=S.clone(),!0;{let R=I[M];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return I[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function x(S){let I=S.uniforms,M=0,R=16;for(let g=0,_=I.length;g<_;g++){let L=Array.isArray(I[g])?I[g]:[I[g]];for(let T=0,E=L.length;T<E;T++){let P=L[T],A=Array.isArray(P.value)?P.value:[P.value],U=Array.isArray(I[g])||Array.isArray(P.value),B=M;for(let F=0,G=A.length;F<G;F++){let V=A[F],Z=y(V,U),oe=M%R,ge=oe%Z.boundary,Ke=oe+ge;M+=ge,Ke!==0&&R-Ke<Z.storage&&(M+=R-Ke),F===0&&(B=M),M+=Z.storage}let z=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new z((M-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let v=M%R;return v>0&&(M+=R-v),S.__size=M,S.__cache={},this}function y(S,I){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(S){let I=S.target;I.removeEventListener("dispose",d),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:m}}var kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function Gv(){return bi===null&&(bi=new El(kv,16,16,us,jn),bi.name="DFG_LUT",bi.minFilter=Kt,bi.magFilter=Kt,bi.wrapS=ui,bi.wrapT=ui,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Dc=class{constructor(e={}){let{canvas:t=cp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Sn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let y=p,d=new Set([Jl,Zl,Yl]),m=new Set([Sn,$n,Xr,Hs,Xl,ql]),S=new Uint32Array(4),I=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,v=null,g=[],_=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,P=null,A=null,U=null,B=null;this._outputColorSpace=Jt;let z=0,F=0,G=null,V=-1,Z=null,oe=new gt,ge=new gt,Ke=null,j=new He(0),he=0,Me=t.width,Ne=t.height,ae=1,ke=null,Be=null,te=new gt(0,0,Me,Ne),be=new gt(0,0,Me,Ne),Fe=!1,ye=new ss,Le=new Rl,$e=!1,at=!1,tt=new Mt,Tn=new k,Ot=new gt,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vn=!1;function q(){return G===null?ae:1}let D=i;function ue(w,O){return t.getContext(w,O)}let de,xe,Q,Ve,Ae,Re,C,b,H,ie,ee,le,ne,J,K,fe,Ce,N,$,se,ce,_e,ve;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Se,!1),D===null){let O="webgl2";if(D=ue(O,w),D===null)throw ue(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(w){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),We("WebGLRenderer: "+w.message),w}function Xe(){de=new j_(D),de.init(),ce=new Nv(D,de),xe=new G_(D,de,e,ce),Q=new Lv(D,de),xe.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),A=D.createFramebuffer(),U=D.createFramebuffer(),B=D.createFramebuffer(),Ve=new ty(D),Ae=new _v,Re=new Dv(D,de,Q,Ae,xe,ce,Ve),C=new $_(T),b=new eg(D),_e=new z_(D,b),H=new Q_(D,b,Ve,_e),ie=new iy(D,H,b,_e,Ve),N=new ny(D,xe,Re),K=new V_(Ae),ee=new xv(T,C,de,xe,_e,K),le=new Bv(T,Ae),ne=new vv,J=new Av(de),Ce=new B_(T,C,Q,ie,x,l),fe=new Pv(T,ie,xe),ve=new zv(D,Ve,xe,Q),$=new k_(D,de,Ve),se=new ey(D,de,Ve),Ve.programs=ee.programs,T.capabilities=xe,T.extensions=de,T.properties=Ae,T.renderLists=ne,T.shadowMap=fe,T.state=Q,T.info=Ve}y!==Sn&&(L=new ry(y,t.width,t.height,a,s,r));let re=new Pu(T,D);this.xr=re,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=de.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=de.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(w){w===void 0||w===ae||(ae=w,this.setSize(Me,Ne,!1))},this.getSize=function(w){return w.set(Me,Ne)},this.setSize=function(w,O,Y=!0){if(re.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=w,Ne=O,t.width=Math.floor(w*ae),t.height=Math.floor(O*ae),Y===!0&&(t.style.width=w+"px",t.style.height=O+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Me*ae,Ne*ae).floor()},this.setDrawingBufferSize=function(w,O,Y){Me=w,Ne=O,ae=Y,t.width=Math.floor(w*Y),t.height=Math.floor(O*Y),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(y===Sn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(oe)},this.getViewport=function(w){return w.copy(te)},this.setViewport=function(w,O,Y,W){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,O,Y,W),Q.viewport(oe.copy(te).multiplyScalar(q()).round())},this.getScissor=function(w){return w.copy(be)},this.setScissor=function(w,O,Y,W){w.isVector4?be.set(w.x,w.y,w.z,w.w):be.set(w,O,Y,W),Q.scissor(ge.copy(be).multiplyScalar(q()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(w){Q.setScissorTest(Fe=w)},this.setOpaqueSort=function(w){ke=w},this.setTransparentSort=function(w){Be=w},this.getClearColor=function(w){return w.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Y=!0){let W=0;if(w){let X=!1;if(G!==null){let pe=G.texture.format;X=d.has(pe)}if(X){let pe=G.texture.type,Ie=m.has(pe),me=Ce.getClearColor(),Ee=Ce.getClearAlpha(),ze=me.r,qe=me.g,it=me.b;Ie?(S[0]=ze,S[1]=qe,S[2]=it,S[3]=Ee,D.clearBufferuiv(D.COLOR,0,S)):(I[0]=ze,I[1]=qe,I[2]=it,I[3]=Ee,D.clearBufferiv(D.COLOR,0,I))}else W|=D.COLOR_BUFFER_BIT}O&&(W|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),L!==null&&L.dispose(),Ce.dispose(),ne.dispose(),J.dispose(),Re.dispose(),Ae.dispose(),C.dispose(),ie.dispose(),H.dispose(),_e.dispose(),ve.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",lf),re.removeEventListener("sessionend",cf),ys.stop()};function je(w){w.preventDefault(),Ro("WebGLRenderer: Context Lost."),E=!0}function Ue(){Ro("WebGLRenderer: Context Restored."),E=!1;let w=Ve.autoReset,O=fe.enabled,Y=fe.autoUpdate,W=fe.needsUpdate,X=fe.type;Xe(),Ve.autoReset=w,fe.enabled=O,fe.autoUpdate=Y,fe.needsUpdate=W,fe.type=X}function Se(w){We("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Qe(w){let O=w.target;O.removeEventListener("dispose",Qe),Dt(O)}function Dt(w){Gn(w),Ae.remove(w)}function Gn(w){let O=Ae.get(w).programs;O!==void 0&&(O.forEach(function(Y){ee.releaseProgram(Y)}),(w.isShaderMaterial||w.isNodeMaterial)&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Y,W,X,pe){O===null&&(O=dn);let Ie=X.isMesh&&X.matrixWorld.determinantAffine()<0,me=Vm(w,O,Y,W,X);Q.setMaterial(W,Ie);let Ee=Y.index,ze=1;if(W.wireframe===!0){if(Ee=H.getWireframeAttribute(Y),Ee===void 0)return;ze=2}let qe=Y.drawRange,it=Y.attributes.position,De=qe.start*ze,nt=(qe.start+qe.count)*ze;pe!==null&&(De=Math.max(De,pe.start*ze),nt=Math.min(nt,(pe.start+pe.count)*ze)),Ee!==null?(De=Math.max(De,0),nt=Math.min(nt,Ee.count)):it!=null&&(De=Math.max(De,0),nt=Math.min(nt,it.count));let At=nt-De;if(At<0||At===1/0)return;_e.setup(X,W,me,Y,Ee);let xt,mt=$;if(Ee!==null&&(xt=b.get(Ee),mt=se,mt.setIndex(xt)),X.isMesh)W.wireframe===!0?(Q.setLineWidth(W.wireframeLinewidth*q()),mt.setMode(D.LINES)):mt.setMode(D.TRIANGLES);else if(X.isLine){let sn=W.linewidth;sn===void 0&&(sn=1),Q.setLineWidth(sn*q()),X.isLineSegments?mt.setMode(D.LINES):X.isLineLoop?mt.setMode(D.LINE_LOOP):mt.setMode(D.LINE_STRIP)}else X.isPoints?mt.setMode(D.POINTS):X.isSprite&&mt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(de.get("WEBGL_multi_draw"))mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let sn=X._multiDrawStarts,Pe=X._multiDrawCounts,pn=X._multiDrawCount,ht=Ee?b.get(Ee).bytesPerElement:1,vs=Ae.get(W).currentProgram.getUniforms();for(let rn=0;rn<pn;rn++)vs.setValue(D,"_gl_DrawID",rn),mt.render(sn[rn]/ht,Pe[rn])}else if(X.isInstancedMesh)mt.renderInstances(De,At,X.count);else if(Y.isInstancedBufferGeometry){let sn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pe=Math.min(Y.instanceCount,sn);mt.renderInstances(De,At,Pe)}else mt.render(De,At)};function af(w,O,Y,W){P!==null&&w.isNodeMaterial&&P.setObject(W,w),$e===!0&&K.setState(w,Y,!1),w.transparent===!0&&w.side===$t&&w.forceSinglePass===!1?(w.side=xn,w.needsUpdate=!0,lo(w,O,W),w.side=cs,w.needsUpdate=!0,lo(w,O,W),w.side=$t):lo(w,O,W)}this.compile=function(w,O,Y=null){Y===null&&(Y=w),P!==null&&P.renderStart(w,O,Y),v=J.get(Y),v.init(O),_.push(v),Y.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),w!==Y&&w.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(),P!==null&&P.updateLights(v.state.lightsArray),at=this.localClippingEnabled,$e=K.init(this.clippingPlanes,at),$e===!0&&K.setGlobalState(this.clippingPlanes,O),P!==null&&fe.render(v.state.shadowsArray,Y,O);let W=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let pe=X.material;if(pe)if(Array.isArray(pe))for(let Ie=0;Ie<pe.length;Ie++){let me=pe[Ie];af(me,Y,O,X),W.add(me)}else af(pe,Y,O,X),W.add(pe)}),v=_.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(w,O,Y=null){let W=this.compile(w,O,Y);return new Promise(X=>{function pe(){if(W.forEach(function(Ie){let Ee=Ae.get(Ie).currentProgram;(Ee===void 0||Ee.isReady())&&W.delete(Ie)}),W.size===0){X(w);return}setTimeout(pe,10)}de.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let th=null;function km(w){th&&th(w)}function lf(){ys.stop()}function cf(){ys.start()}let ys=new Gp;ys.setAnimationLoop(km),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(w){th=w,re.setAnimationLoop(w),w===null?ys.stop():ys.start()},re.addEventListener("sessionstart",lf),re.addEventListener("sessionend",cf),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P!==null&&P.renderStart(w,O);let Y=re.enabled===!0&&re.isPresenting===!0,W=L!==null&&(G===null||Y)&&L.begin(T,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(O),O=re.getCamera()),w.isScene===!0&&w.onBeforeRender(T,w,O,G),v=J.get(w,_.length),v.init(O),v.state.textureUnits=Re.getTextureUnits(),_.push(v),tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Le.setFromArrayCamera(O):ye.setFromProjectionMatrix(tt,Fn,O.reversedDepth),at=this.localClippingEnabled,$e=K.init(this.clippingPlanes,at),R=ne.get(w,g.length),R.init(),g.push(R),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ie=T.xr.getDepthSensingMesh();Ie!==null&&nh(Ie,O,-1/0,T.sortObjects)}nh(w,O,0,T.sortObjects),R.finish(),P!==null&&P.updateLights(v.state.lightsArray),T.sortObjects===!0&&R.sort(ke,Be),vn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,vn&&Ce.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),$e===!0&&K.beginShadows();let X=v.state.shadowsArray;if(fe.render(X,w,O),$e===!0&&K.endShadows(),(W&&L.hasRenderPass())===!1){let Ie=R.opaque,me=R.transmissive;if(v.setupLights(),O.isArrayCamera){let Ee=O.cameras;if(me.length>0)for(let ze=0,qe=Ee.length;ze<qe;ze++){let it=Ee[ze];uf(Ie,me,w,it)}vn&&Ce.render(w);for(let ze=0,qe=Ee.length;ze<qe;ze++){let it=Ee[ze];hf(R,w,it,it.viewport)}}else me.length>0&&uf(Ie,me,w,O),vn&&Ce.render(w),hf(R,w,O)}G!==null&&F===0&&(Re.updateMultisampleRenderTarget(G),Re.updateRenderTargetMipmap(G)),W&&L.end(T),w.isScene===!0&&w.onAfterRender(T,w,O),_e.resetDefaultState(),V=-1,Z=null,_.pop(),_.length>0?(v=_[_.length-1],Re.setTextureUnits(v.state.textureUnits),$e===!0&&K.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,P!==null&&P.renderEnd()};function nh(w,O,Y,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){let Ie=O.isArrayCamera?Le:ye;if(!w.frustumCulled||w.intersectsFrustum(Ie)){W&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(tt);let me=ie.update(w),Ee=w.material;Ee.visible&&R.push(w,me,Ee,Y,Ot.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Ie=O.isArrayCamera?Le:ye;if(!w.frustumCulled||w.intersectsFrustum(Ie)){let me=ie.update(w),Ee=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ot.copy(me.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(tt)),Array.isArray(Ee)){let ze=me.groups;for(let qe=0,it=ze.length;qe<it;qe++){let De=ze[qe],nt=Ee[De.materialIndex];nt&&nt.visible&&R.push(w,me,nt,Y,Ot.z,De,O)}}else Ee.visible&&R.push(w,me,Ee,Y,Ot.z,null,O)}}}let pe=w.children;for(let Ie=0,me=pe.length;Ie<me;Ie++)nh(pe[Ie],O,Y,W)}function hf(w,O,Y,W){let{opaque:X,transmissive:pe,transparent:Ie}=w;v.setupLightsView(Y),$e===!0&&K.setGlobalState(T.clippingPlanes,Y),W&&Q.viewport(oe.copy(W)),X.length>0&&Ma(X,O,Y),pe.length>0&&Ma(pe,O,Y),Ie.length>0&&Ma(Ie,O,Y),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function uf(w,O,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[W.id]===void 0){let De=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[W.id]=new En(1,1,{generateMipmaps:!0,type:De?jn:Sn,minFilter:Vi,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let pe=v.state.transmissionRenderTarget[W.id],Ie=W.viewport||oe;pe.setSize(Ie.z*T.transmissionResolutionScale,Ie.w*T.transmissionResolutionScale);let me=T.getRenderTarget(),Ee=T.getActiveCubeFace(),ze=T.getActiveMipmapLevel();T.setRenderTarget(pe),T.getClearColor(j),he=T.getClearAlpha(),he<1&&T.setClearColor(16777215,.5),T.clear(),vn&&Ce.render(Y);let qe=T.toneMapping;T.toneMapping=Si;let it=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),v.setupLightsView(W),$e===!0&&K.setGlobalState(T.clippingPlanes,W),Ma(w,Y,W),Re.updateMultisampleRenderTarget(pe),Re.updateRenderTargetMipmap(pe),de.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let nt=0,At=O.length;nt<At;nt++){let xt=O[nt],{object:mt,geometry:sn,material:Pe,group:pn}=xt;if(Pe.side===$t&&mt.layers.test(W.layers)){let ht=Pe.side;Pe.side=xn,Pe.needsUpdate=!0,ff(mt,Y,W,sn,Pe,pn),Pe.side=ht,Pe.needsUpdate=!0,De=!0}}De===!0&&(Re.updateMultisampleRenderTarget(pe),Re.updateRenderTargetMipmap(pe))}T.setRenderTarget(me,Ee,ze),T.setClearColor(j,he),it!==void 0&&(W.viewport=it),T.toneMapping=qe}function Ma(w,O,Y){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,pe=w.length;X<pe;X++){let Ie=w[X],{object:me,geometry:Ee,group:ze}=Ie,qe=Ie.material;qe.allowOverride===!0&&W!==null&&(qe=W),me.layers.test(Y.layers)&&ff(me,O,Y,Ee,qe,ze)}}function ff(w,O,Y,W,X,pe){P!==null&&X.isNodeMaterial&&P.setObject(w,X),w.onBeforeRender(T,O,Y,W,X,pe),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(T,O,Y,W,w,pe),X.transparent===!0&&X.side===$t&&X.forceSinglePass===!1?(X.side=xn,X.needsUpdate=!0,T.renderBufferDirect(Y,O,W,X,w,pe),X.side=cs,X.needsUpdate=!0,T.renderBufferDirect(Y,O,W,X,w,pe),X.side=$t):T.renderBufferDirect(Y,O,W,X,w,pe),w.onAfterRender(T,O,Y,W,X,pe)}function df(w){let O=0;for(let Y of w)Y.texture!==null&&O++;return O}function lo(w,O,Y){O.isScene!==!0&&(O=dn);let W=Ae.get(w),X=v.state.lights,pe=v.state.shadowsArray,Ie=X.state.version,me=ee.getParameters(w,X.state,pe,O,Y,v.state.lightProbeGridArray),Ee=ee.getProgramCacheKey(me),ze=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=C.get(w.envMap||W.environment,qe),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",Qe),ze=new Map,W.programs=ze,W.programVariants=new Map);let it=ze.get(Ee);if(it!==void 0){if(W.currentProgram===it&&W.lightsStateVersion===Ie)return mf(w,me),it}else me.uniforms=ee.getUniforms(w),P!==null&&w.isNodeMaterial&&P.build(w,Y,me),w.onBeforeCompile(me,T),it=ee.acquireProgram(me,Ee),ze.set(Ee,it),W.uniforms=me.uniforms;let De=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=K.uniform),mf(w,me),W.needsLights=Wm(w),W.lightsStateVersion=Ie,W.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.sunLights.value=X.state.sun,De.sunLightShadows.value=X.state.sunShadow,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.sunShadowMatrix.value=X.state.sunShadowMatrix,De.sunShadowCascade.value=X.state.sunShadowCascade,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=df(v.state.lightProbeGridArray),W.currentProgram=it,W.uniformsList=null,it}function Gm(w,O,Y,W,X){let pe=Ae.get(w),Ie=pe.currentProgram.id+","+W+","+X,me=pe.programVariants.get(Ie);return me===void 0?(me=lo(w,O,Y),pe.programVariants.set(Ie,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=W,pe.toneMapping=X),me}function pf(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=qr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function mf(w,O){let Y=Ae.get(w);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Vm(w,O,Y,W,X){O.isScene!==!0&&(O=dn),Re.resetTextureUnits();let pe=O.fog,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,me=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:st.workingColorSpace,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,ze=C.get(W.envMap||Ie,Ee),qe=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),De=!!Y.morphAttributes.position,nt=!!Y.morphAttributes.normal,At=!!Y.morphAttributes.color,xt=Si;W.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(xt=T.toneMapping);let mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,sn=mt!==void 0?mt.length:0,Pe=Ae.get(W),pn=v.state.lights;if($e===!0&&(at===!0||w!==Z)){let yt=w===Z&&W.id===V;K.setState(W,w,yt)}let ht=!1,vs=!1;W.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==pn.state.version||X.isBatchedMesh&&Pe.batching===!1||!X.isBatchedMesh&&Pe.batching===!0||X.isBatchedMesh&&Pe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pe.instancing===!1||!X.isInstancedMesh&&Pe.instancing===!0||X.isSkinnedMesh&&Pe.skinning===!1||!X.isSkinnedMesh&&Pe.skinning===!0||X.isInstancedMesh&&Pe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pe.instancingMorph===!1&&X.morphTexture!==null||Pe.envMap!==ze||W.fog===!0&&Pe.fog!==pe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==K.numPlanes||Pe.numIntersection!==K.numIntersection)||Pe.vertexAlphas!==qe||Pe.vertexTangents!==it||Pe.morphTargets!==De||Pe.morphNormals!==nt||Pe.morphColors!==At||Pe.morphTargetsCount!==sn||Pe.numLightProbeGrids!==df(v.state.lightProbeGridArray)?ht=!0:(Pe.outputColorSpace!==me||Pe.toneMapping!==xt)&&(vs=!0):(ht=!0,Pe.__version=W.version);let rn=Pe.currentProgram;(ht===!0||vs===!0)&&(rn=vs===!0?Gm(W,O,X,me,xt):lo(W,O,X),P&&W.isNodeMaterial&&P.onUpdateProgram(W,rn,Pe));let ba=!1,qi=!1,Ss=!1,lt=rn.getUniforms(),Wt=Pe.uniforms;if(Q.useProgram(rn.program)&&(ba=!0,qi=!0,Ss=!0),W.id!==V&&(V=W.id,qi=!0),ba||Z!==w){Q.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),lt.setValue(D,"projectionMatrix",w.projectionMatrix),lt.setValue(D,"viewMatrix",w.matrixWorldInverse);let Bt=lt.map.cameraPosition;Bt!==void 0&&Bt.setValue(D,Tn.setFromMatrixPosition(w.matrixWorld)),xe.logarithmicDepthBuffer&&lt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&lt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,qi=!0,Ss=!0)}if(Pe.needsLights&&(pn.state.sunShadowMap.length>0&&lt.setValue(D,"sunShadowMap",pn.state.sunShadowMap,Re),pn.state.directionalShadowMap.length>0&&lt.setValue(D,"directionalShadowMap",pn.state.directionalShadowMap,Re),pn.state.spotShadowMap.length>0&&lt.setValue(D,"spotShadowMap",pn.state.spotShadowMap,Re),pn.state.pointShadowMap.length>0&&lt.setValue(D,"pointShadowMap",pn.state.pointShadowMap,Re)),X.isSkinnedMesh){lt.setOptional(D,X,"bindMatrix"),lt.setOptional(D,X,"bindMatrixInverse");let yt=X.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),lt.setValue(D,"boneTexture",yt.boneTexture,Re))}X.isBatchedMesh&&(lt.setOptional(D,X,"batchingTexture"),lt.setValue(D,"batchingTexture",X._matricesTexture,Re),lt.setOptional(D,X,"batchingIdTexture"),lt.setValue(D,"batchingIdTexture",X._indirectTexture,Re),lt.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(D,"batchingColorTexture",X._colorsTexture,Re));let Vn=Y.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&N.update(X,Y,rn),(qi||Pe.receiveShadow!==X.receiveShadow)&&(Pe.receiveShadow=X.receiveShadow,lt.setValue(D,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Wt.envMapIntensity.value=O.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Gv()),qi){if(lt.setValue(D,"toneMappingExposure",T.toneMappingExposure),Pe.needsLights&&Hm(Wt,Ss),pe&&W.fog===!0&&le.refreshFogUniforms(Wt,pe),le.refreshMaterialUniforms(Wt,W,ae,Ne,v.state.transmissionRenderTarget[w.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let yt=M,Bt=0;for(let oi of v.state.lightProbeGridArray)oi.texture!==null&&(yt.textures[Bt]=oi.texture,yt.min[Bt]=oi.boundingBox.min,yt.max[Bt]=oi.boundingBox.max,yt.resolution[Bt]=oi.resolution,yt.intensity[Bt]=oi.intensity,Bt++);for(let oi in yt)yt[oi].length=Bt;Wt.probesSH.value=yt.textures,Wt.probesMin.value=yt.min,Wt.probesMax.value=yt.max,Wt.probesResolution.value=yt.resolution,Wt.probesIntensity.value=yt.intensity}qr.upload(D,pf(Pe),Wt,Re)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(qr.upload(D,pf(Pe),Wt,Re),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&lt.setValue(D,"center",X.center),lt.setValue(D,"modelViewMatrix",X.modelViewMatrix),lt.setValue(D,"normalMatrix",X.normalMatrix),lt.setValue(D,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let yt=W.uniformsGroups;for(let Bt=0,oi=yt.length;Bt<oi;Bt++){let xf=yt[Bt];ve.update(xf,rn),ve.bind(xf,rn)}}return rn}function Hm(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Wm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,O,Y){let W=Ae.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ae.get(w.texture).__webglTexture=O,Ae.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Y=Ae.get(w);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Y=0){G=w,z=O,F=Y;let W=null,X=!1,pe=!1;if(w){let me=Ae.get(w);if(me.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(D.FRAMEBUFFER,me.__webglFramebuffer),oe.copy(w.viewport),ge.copy(w.scissor),Ke=w.scissorTest,Q.viewport(oe),Q.scissor(ge),Q.setScissorTest(Ke),V=-1;return}else if(me.__webglFramebuffer===void 0)Re.setupRenderTarget(w);else if(me.__hasExternalTextures)Re.rebindTextures(w,Ae.get(w.texture).__webglTexture,Ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let qe=w.depthTexture;if(me.__boundDepthTexture!==qe){if(qe!==null&&Ae.has(qe)&&(w.width!==qe.image.width||w.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(w)}}let Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(pe=!0);let ze=Ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?W=ze[O][Y]:W=ze[O],X=!0):w.samples>0&&Re.useMultisampledRTT(w)===!1?W=Ae.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?W=ze[Y]:W=ze,oe.copy(w.viewport),ge.copy(w.scissor),Ke=w.scissorTest}else oe.copy(te).multiplyScalar(ae).round(),ge.copy(be).multiplyScalar(ae).round(),Ke=Fe;if(Y!==0&&(W=A),Q.bindFramebuffer(D.FRAMEBUFFER,W)&&Q.drawBuffers(w,W),Q.viewport(oe),Q.scissor(ge),Q.setScissorTest(Ke),X){let me=Ae.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,me.__webglTexture,Y)}else if(pe){let me=O;for(let Ee=0;Ee<w.textures.length;Ee++){let ze=Ae.get(w.textures[Ee]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ee,ze.__webglTexture,Y,me)}}else if(w!==null&&Y!==0){let me=Ae.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,me.__webglTexture,Y)}V=-1};function gf(w){let O=Ae.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=xe.textureFormatReadable(w.format),O.__typeReadable=xe.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Y,W,X,pe,Ie,me=0){if(!(w&&w.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let ze=Q.getBoundFramebuffer(D.READ_FRAMEBUFFER);Q.bindFramebuffer(D.READ_FRAMEBUFFER,Ee);try{let qe=w.textures[me],it=qe.format,De=qe.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+me);let nt=gf(qe);if(nt.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-W&&Y>=0&&Y<=w.height-X&&D.readPixels(O,Y,W,X,ce.convert(it),ce.convert(De),pe)}finally{Q.bindFramebuffer(D.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(w,O,Y,W,X,pe,Ie,me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(O>=0&&O<=w.width-W&&Y>=0&&Y<=w.height-X){let ze=Q.getBoundFramebuffer(D.READ_FRAMEBUFFER);Q.bindFramebuffer(D.READ_FRAMEBUFFER,Ee);let qe=w.textures[me],it=qe.format,De=qe.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+me);let nt=gf(qe);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,At),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),D.readPixels(O,Y,W,X,ce.convert(it),ce.convert(De),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),Q.bindFramebuffer(D.READ_FRAMEBUFFER,ze);let xt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await up(D,xt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,At),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(At),D.deleteSync(xt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(w.image.width*W),pe=Math.floor(w.image.height*W),Ie=O!==null?O.x:0,me=O!==null?O.y:0;Re.setTexture2D(w,0),Q.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Ie,me,X,pe),Q.unbindTexture()},this.copyTextureToTexture=function(w,O,Y=null,W=null,X=0,pe=0){let Ie,me,Ee,ze,qe,it,De,nt,At,xt=w.isCompressedTexture?w.mipmaps[pe]:w.image;if(Y!==null)Ie=Y.max.x-Y.min.x,me=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,ze=Y.min.x,qe=Y.min.y,it=Y.isBox3?Y.min.z:0;else{let lt=Math.pow(2,-X);Ie=Math.floor(w.width*lt),me=Math.floor(w.height*lt),w.isDataArrayTexture?Ee=xt.depth:w.isData3DTexture?Ee=Math.floor(xt.depth*lt):Ee=1,ze=0,qe=0,it=0}W!==null?(De=W.x,nt=W.y,At=W.z):(De=0,nt=0,At=0);let mt=ce.convert(O.format),sn=ce.convert(O.type),Pe;O.isData3DTexture?(Re.setTexture3D(O,0),Pe=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Re.setTexture2DArray(O,0),Pe=D.TEXTURE_2D_ARRAY):(Re.setTexture2D(O,0),Pe=D.TEXTURE_2D),Q.activeTexture(D.TEXTURE0),Q.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),Q.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Q.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let pn=Q.getParameter(D.UNPACK_ROW_LENGTH),ht=Q.getParameter(D.UNPACK_IMAGE_HEIGHT),vs=Q.getParameter(D.UNPACK_SKIP_PIXELS),rn=Q.getParameter(D.UNPACK_SKIP_ROWS),ba=Q.getParameter(D.UNPACK_SKIP_IMAGES);Q.pixelStorei(D.UNPACK_ROW_LENGTH,xt.width),Q.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt.height),Q.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),Q.pixelStorei(D.UNPACK_SKIP_ROWS,qe),Q.pixelStorei(D.UNPACK_SKIP_IMAGES,it);let qi=w.isDataArrayTexture||w.isData3DTexture,Ss=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let lt=Ae.get(w),Wt=Ae.get(O),Vn=Ae.get(lt.__renderTarget),yt=Ae.get(Wt.__renderTarget);Q.bindFramebuffer(D.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Bt=0;Bt<Ee;Bt++)qi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.get(w).__webglTexture,X,it+Bt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.get(O).__webglTexture,pe,At+Bt)),D.blitFramebuffer(ze,qe,ze+Ie,qe+me,De,nt,De+Ie,nt+me,D.DEPTH_BUFFER_BIT,D.NEAREST);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Ae.has(w)){let lt=Ae.get(w),Wt=Ae.get(O);Q.bindFramebuffer(D.READ_FRAMEBUFFER,U),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let Vn=0;Vn<Ee;Vn++)qi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.__webglTexture,X,it+Vn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,lt.__webglTexture,X),Ss?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wt.__webglTexture,pe,At+Vn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wt.__webglTexture,pe),X!==0?D.blitFramebuffer(ze,qe,ze+Ie,qe+me,De,nt,De+Ie,nt+me,D.COLOR_BUFFER_BIT,D.NEAREST):Ss?D.copyTexSubImage3D(Pe,pe,De,nt,At+Vn,ze,qe,Ie,me):D.copyTexSubImage2D(Pe,pe,De,nt,ze,qe,Ie,me);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ss?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Pe,pe,De,nt,At,Ie,me,Ee,mt,sn,xt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Pe,pe,De,nt,At,xt.width,xt.height,Ee,mt,xt.data):D.texSubImage3D(Pe,pe,De,nt,At,Ie,me,Ee,mt,sn,xt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,De,nt,Ie,me,mt,sn,xt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,De,nt,xt.width,xt.height,mt,xt.data):D.texSubImage2D(D.TEXTURE_2D,pe,De,nt,Ie,me,mt,sn,xt);Q.pixelStorei(D.UNPACK_ROW_LENGTH,pn),Q.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ht),Q.pixelStorei(D.UNPACK_SKIP_PIXELS,vs),Q.pixelStorei(D.UNPACK_SKIP_ROWS,rn),Q.pixelStorei(D.UNPACK_SKIP_IMAGES,ba),pe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&D.generateMipmap(Pe),Q.unbindTexture()},this.initRenderTarget=function(w){Ae.get(w).__webglFramebuffer===void 0&&Re.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Re.setTextureCube(w,0):w.isData3DTexture?Re.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Re.setTexture2DArray(w,0):Re.setTexture2D(w,0),Q.unbindTexture()},this.resetState=function(){z=0,F=0,G=null,Q.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function Jr(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new kt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in h.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(h.attributes[x]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in h.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(h.morphAttributes[x]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=h.index.count;else if(h.attributes.position!==void 0)x=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,u),c+=x}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let x=0;x<p.count;++x)h.push(p.getX(x)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=jp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][f]);let x=jp(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}}return l}function jp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Mn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new zt(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,p=u.count;f<p;f++)for(let x=0;x<t;x++){let y=u.getComponent(f,x);a.setComponent(f+h,x,y)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Vv=new Float64Array(1),_T=new Int32Array(Vv.buffer);var{sin:bn,cos:Ys,PI:ei}=Math;function Qp(n,e){let{cylinder:t,stamp:i,painted:s,lit:r,box:o,glow:a,flat:l,ao:c,pool:u,geo:h,material:f,mesh:p,scene:x,mat:y,maps:d,machines:m,light:S,add:I,color:M,edge:R,black:v,gold:g,ivory:_,blue:L,tint:T,decal:E,slogans:P}=e,{level:A,room:U}=n,{w:B,h:z}=U,F=A===0||A===6,G=A===2||A===8,V=T(M,.21),Z=T(M,.67),oe=y({map:S,color:M,...I,opacity:.76}),ge=y({map:d[n.data.emblem],alphaTest:.18});for(let Be of U.terrain){if(Be.style!=="post")continue;let{x:te,z:be,height:Fe,rx:ye}=Be;if(l(u,te,.019,be,4.1,4.1),F){t(te,Fe/2,be,.79*ye,Fe,v,!1,.68*ye);for(let Le=0;Le<12;Le++){let $e=Le*ei/6;t(te+Ys($e)*.74*ye,Fe*.53,be+bn($e)*.74*ye,.055,Fe-.68,Le%3===0?g:Z,Le%3===0,.042,7)}for(let Le of[.14,.36,.69,Fe-.89,Fe-.63,Fe-.26])t(te,Le,be,ye,.21,Z,!1,ye*.94),t(te,Le+.105,be,ye,.035,_,!0);t(te,Fe+.13,be,ye*1.24,.56,v,!1,ye*1.38),t(te,Fe+.14,be,ye*1.28,.16,M,!0),t(te,(Fe+7.5)/2,be,.36,7.5-Fe,V)}else if(A===8){for(let Le=0;Le<17;Le++)t(te,.16+Le*.303,be,.29,.317,Le%2?8668980:11102008,!1,.238,8);for(let Le=0;Le<11;Le++){let $e=Le*2.4;for(let at=0;at<6;at++){let tt=.19+.42*at;o(te+tt*Ys($e),Fe+.12*bn(Le)+.35*bn(at*.9)-.06*at,be-tt*bn($e),.57,.085,.25+.44*bn(at*ei/6),[2014839,293485,9100098][Le%3],!1,$e,.72*Ys(at*.75)-.25)}}for(let Le=0;Le<9;Le++)t(te,1+.29*Le,be,.304,.043,_,!0)}else if(A===4||A===7){for(let Le of[-1,1])for(let $e of[-1,1]){let at=$e===1?0:ei/2;t(te+Le*ye*.77,3.56,be+$e*ye*.77,.071,7.12,Z);for(let tt=0;tt<8;tt++)o(te+Le*bn(at)*ye*.77,.45+.88*tt,be+Le*Ys(at)*ye*.77,Math.hypot(1.54*ye,.89),.051,.051,tt%2?M:V,!0,at,tt%2?.76:-.76)}if(A===4){o(te,1.3,be,2*ye,2.6,2*ye,v);for(let Le of[-1,1])for(let $e of[.66,1.86])for(let at=0;at<4;at++){let tt=.58-.14*at;i(at===1?r:s,new Rt(tt,tt,.06,24).rotateX(ei/2),[3817819,R,1446696,5261147][at],te,$e,be+Le*(ye+at*.062))}}}else{t(te,.5*Fe,be,ye,Fe,A===2?R:v,!1,ye,10);for(let Le of[.21,.44,2.75,3.09,Fe-.44,Fe-.09])t(te,Le,be,ye*1.1,.17,v),t(te,Le+.012,be,ye*1.13,.054,M,!0);for(let Le of[-1,1])if(E(ge,te,1.63,be+Le*(ye+.016),ye*1.46,ye*1.46,Le===1?0:ei),A===3||A===5)for(let $e=0;$e<11;$e++)o(te+Le*(ye+.014),.59+$e*.174,be,.034,.078,ye*1.18,$e%4?M:R,!0),o(te+Le*ye*.82,.59+$e*.174,be+ye*.64,.095,.081,.09,$e%3?R:_,!0)}a(M,te,3.17,be,2.53,.48)}let Ke=A===1?4.63:4.96,j=-z*.69,he=new St;x.add(he),he.position.set(0,Ke,j);let Me=f({color:g,emissive:8406551,flatShading:!0}),Ne=y({color:_});function ae(Be,te,be=0,Fe=0,ye=0){return p(te,h(Be),be,Fe,ye,he)}function ke(Be,te,be){return ae(new yi(Be,te,8,48),be)}if(A===0){ae(new Rt(1.14,1.04,.55,16),Me,0,-.29);for(let Be of[-.55,-.07])ke(1.11,.058,Ne).rotation.x=ei/2;for(let Be=0;Be<10;Be++){let te=Be*ei/5,be=Be%2?.64:1.12;ae(new Bs(.46,be,4),Me,bn(te)*1.134,be*.5-.12,Ys(te)*1.134).rotation.y=te,ae(new zr(.115),Ne,bn(te)*1.13,be-.07,Ys(te)*1.13),ae(new zr(.166),y({color:16719984}),bn(te)*1.14,-.3,Ys(te)*1.14)}he.rotation.x=.21}else if(A===1)ae(new Rt(1.72,1.72,.14,48),Me),ae(new _i(1.73,48),y({map:d.planet,side:$t}),0,.079).rotation.x=-ei/2,ke(2.03,.031,Ne).rotation.x=ei/2,ke(2.24,.023,y({color:L})).rotation.x=1.29,ae(new Oo(.29,1),Me,2.04),he.rotation.x=.47;else if(A===3||A===7){let Be=ae(new zo(1,32,16),A===3?Me:Ne);Be.scale.y=A===3?1.33:1;for(let te=0;te<3;te++)ke(1.53+te*.23,.032,y({color:te===1?R:M})).rotation.set(1.22,.6,te*ei/3)}else ke(1.39,.094,Me),ke(1.58,.028,Ne),ae(new _i(1.38,48),y({color:v})),ae(new Ct(2.24,2.24),ge,0,0,.05);if(a(M,0,0,0,5.84,.38,he),m.push(Be=>{he.position.y=Ke+.17*bn(Be*1.9),he.rotation.y=A===0||A===1||A===3||A===7?Be*.61:.38*bn(Be*1.41),he.rotation.z=.132*bn(Be*1.32)}),!G)for(let Be of[-1,1]){let te=Be*z*.48;o(0,6.76,te,1.85*B,.48,.67,v),o(0,6.52,te,1.85*B,.072,.74,R,!0);for(let be=-3;be<=3;be++){let Fe=be*B*.244;t(Fe,6.23,te,.37,.55,v,!1,.26),t(Fe,5.99,te,.345,.097,M,!0),E(oe,Fe,5.97,te+.33,2.74,2.74),l(u,Fe,.018,te,5.73,4.2)}}if(A===4)for(let Be of[-1,1])for(let te=0;te<11;te++){let be=Be*(2.56+te*.52),Fe=p(y({color:te%3===0?R:M}),h(new dt(.34,1,.22)),be,2.36,-8.6);m.push(ye=>{let Le=.37+(1+bn(te*.81+ye*7))*(.46+n.boss.pulse*2.52);Fe.scale.y=Le,Fe.position.y=1.4+Le/2})}if(A===5||A===3)for(let Be of[-1,1]){let te=Be*(A===3?6.66:4.21);o(te,5.21,0,.45,.41,z*1.8,v),o(te,5,0,.46,.073,z*1.8,M,!0);for(let be=0;be<5;be++){let Fe=z*(be-2)*.335;t(te,4.66,Fe,.029,.79,_);let ye=new Gt(new Ut({map:d[A===5?5:2],transparent:!0,depthWrite:!1}));x.add(ye),e.surface.push(ye.material),ye.position.set(te,3.93,Fe),ye.scale.setScalar(1.07),m.push(Le=>{ye.material.rotation=.14*bn(Le*2+be)})}}for(let Be of[-1,1]){let te=Be*(B-.49);o(te,3.97,0,.15,1.04,8,v),E(P[Be<0?0:1],te-Be*.085,3.97,0,7.68,.92,-Be*ei/2)}}var{PI:ti,sin:Lu,cos:Hv,abs:TT,max:Du,min:Wv}=Math,Xv=[["GAL   /   OFFICE OF GAL","APPEALS  \u2191  ALSO GAL"],["END OF THE WORLD","NO ROUND TRIPS"],["PHUKET   /   FIGHT CLUB","BREAD IS A BANNED SUBSTANCE"],["INFERENCE LAB","COST PER EGG   $50,000"],["DANIEL   /   LIVE","FEAT. DANIEL ON DRUMS"],["RIBEYE CONTROL","PASSPORTS OPEN AT THE COW"],["TERMINAL 1A","ECONOMY  \u2193  SEE OTHER PLANE"],["LUX OPEN","11 \u2013 0   /   STILL WARMING UP"],["YARIV BEACH CLUB","06:00  /  MANDATORY SUNRISE"]];function em(n,{scene:e,mat:t,maps:i,canvas:s,surface:r,machines:o,shadows:a}){let{room:l,data:c}=n,{w:u,h}=l,{color:f,base:p}=c,x=n.level,y=["#fc52bd","#04a7e1","#df1832","#25dace","#ff2172","#f22645","#bd4a68","#53d1fa","#fd8a45"][x],d="#5bffff",m="#fff4c4",S="#ffae30",I="#0c0c22",M=(q,D)=>new He(q).multiplyScalar(D),R=new Map,v=(q={})=>{let D=new Go(q);return r.push(D),D},g=v({vertexColors:!0,flatShading:!0}),_=t({vertexColors:!0});e.add(new zs(13820415,14990335,1.41));let L=new ls(16772570,2.21);L.position.set(6,13,9),e.add(L);let T=new ls(f,1.64);T.position.set(-7,4,-5),e.add(T);let E=new ks(16755298,0,5.25);e.add(E),o.push(q=>{let D=n.p;E.position.set(D.x+Lu(D.a)*.9,D.y+.7,D.z-Hv(D.a)*.9),E.intensity=Du(0,1-10*(q-n.shotAt))*6});let P=q=>(r.push(q),q);function A(q,D,ue,de,xe,Q=e){let Ve=new ut(D,q);return Q.add(Ve),Ve.position.set(ue,de,xe),Ve}function U(q,D,ue,de,xe,Q,Ve=0){D.rotateY(Ve),D.translate(de,xe,Q);let Ae=new He(ue),Re=D.attributes.position,C=new zt(new Float32Array(3*Re.count),3);for(let b=0;b<Re.count;b++)C.setXYZ(b,Ae.r,Ae.g,Ae.b);D.setAttribute("color",C),R.has(q)||R.set(q,[]),R.get(q).push(D)}function B(q,D,ue,de,xe,Q,Ve,Ae=!1,Re=0,C=0){U(Ae?_:g,new dt(de,xe,Q).rotateZ(C),Ve,q,D,ue,Re)}function z(q,D,ue,de,xe,Q,Ve=!1,Ae=de,Re=16){U(Ve?_:g,new Rt(Ae,de,xe,Re),Q,q,D,ue)}function F(q,D,ue,de,xe,Q,Ve=0){U(q,new Ct(xe,Q).rotateX(-ti/2),16777215,D,ue,de,Ve)}function G(q,D,ue,de,xe,Q,Ve=0){U(q,new Ct(xe,Q),16777215,D,ue,de,Ve)}let V={transparent:!0,depthWrite:!1,blending:It},Z=s(128,128,q=>{let D=q.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"#ffffffff"),D.addColorStop(.29,"#ffffff73"),D.addColorStop(.62,"#ffffff22"),D.addColorStop(1,"#ffffff00"),q.fillStyle=D,q.fillRect(0,0,128,128)}),oe=new Map;function ge(q,D,ue,de,xe,Q=.6,Ve=e){let Ae=q+":"+Q;if(!oe.has(Ae)){let C=new Ut({map:Z,color:q,opacity:Q,...V});r.push(C),oe.set(Ae,C)}let Re=new Gt(oe.get(Ae));return Re.position.set(D,ue,de),Re.scale.setScalar(xe),Ve.add(Re),Re}let Ke=t({map:Z,color:f,...V,opacity:.55}),j=t({map:a,transparent:!0,opacity:.91,depthWrite:!1}),he=t({map:Z,color:d,...V,opacity:.7}),Me=s(512,512,(q,D)=>{q.fillStyle=I,q.fillRect(0,0,D,D);for(let ue=0;ue<4;ue++)for(let de=0;de<4;de++){let xe=ue*128,Q=de*128;q.fillStyle=p,q.fillRect(xe+1,Q+1,126,126),q.fillStyle=(ue+de)%2?"#b9b5fa1a":"#15123738",q.fillRect(xe+1,Q+1,126,126),q.fillStyle="#fafaff40",q.fillRect(xe+2,Q+2,124,2),q.fillRect(xe+2,Q+2,2,124),q.fillStyle="#00002175",q.fillRect(xe+2,Q+123,124,3);for(let Ve=0;Ve<12;Ve++)q.fillRect(xe+8+Ve*9,Q+106,5,5);q.fillStyle=f+"60";for(let Ve of[8,116])for(let Ae of[8,116])q.fillRect(xe+Ve,Q+Ae,4,4)}});Me.wrapS=Me.wrapT=Us,Me.anisotropy=8;let Ne=v({map:Me}),ae=s(512,256,q=>{let D=q.createLinearGradient(0,0,0,256);D.addColorStop(0,"#09091d"),D.addColorStop(.3,p),D.addColorStop(.75,"#131426"),D.addColorStop(1,"#000211"),q.fillStyle=D,q.fillRect(0,0,512,256),q.lineWidth=6,q.strokeStyle=I,q.strokeRect(4,2,504,252),q.strokeStyle=f+"72",q.lineWidth=2,q.strokeRect(24,38,464,184);for(let xe=0;xe<2;xe++){let Q=xe*398+30;q.fillStyle="#000519",q.fillRect(Q,48,55,148);for(let Ve=0;Ve<8;Ve++)q.fillStyle="#384364",q.fillRect(Q+2,53+Ve*18,51,8),q.fillStyle="#73779c",q.fillRect(Q+2,53+Ve*18,51,2)}for(let xe of[102,389])for(let Q of[51,169])q.fillStyle="#737290",q.fillRect(xe,Q,14,14);q.fillStyle=f,q.fillRect(29,14,451,5),q.fillStyle=y,q.fillRect(25,228,462,6),q.save(),q.translate(256,128);for(let xe=0;xe<4;xe++)q.rotate(ti/2),q.fillStyle=f+"70",q.fillRect(-64,-64,105,4);let ue=i[c.emblem],de=ue.image;q.drawImage(de,de.width*ue.offset.x,de.height*(1-ue.offset.y-ue.repeat.y),de.width*ue.repeat.x,de.height*ue.repeat.y,-52,-52,104,104),q.restore()});ae.wrapS=Us,ae.anisotropy=4;let ke=v({map:ae}),Be=s(256,512,(q,D,ue)=>{q.fillStyle="#13152a",q.fillRect(0,0,D,ue);for(let de of[6,231]){q.fillStyle=f,q.fillRect(de,0,19,ue),q.fillStyle=I;for(let xe=0;xe<512;xe+=32)q.fillRect(de,xe,19,9)}for(let de=8;de<ue;de+=32)q.fillStyle="#343249",q.fillRect(33,de,190,8);for(let de=0;de<3;de++)q.strokeStyle=de===1?"#fffdd1":f,q.lineWidth=16,q.beginPath(),q.moveTo(63,de*153+125),q.lineTo(128,de*153+66),q.lineTo(193,de*153+125),q.stroke()});Be.anisotropy=8;let te=t({map:Be});function be(q){let D=s(768,110,(ue,de,xe)=>{ue.fillStyle="#08091b",ue.fillRect(0,0,de,xe),ue.fillStyle=y,ue.fillRect(0,0,de,6),ue.fillRect(0,104,de,6),ue.font="67px Display",ue.textAlign="center",ue.fillStyle=m,ue.fillText(q,384,79,705),ue.fillStyle=f;for(let Q of[7,748])ue.fillRect(Q,17,13,76)});return D.anisotropy=4,t({map:D})}let Fe=Xv[x].map(be);for(let q of l.terrain){let{x:D,z:ue,rx:de,rz:xe,height:Q,style:Ve}=q,Ae=de*2,Re=xe*2;if(F(j,D,.006,ue,Ae*1.83+1.5,Re*1.83+1.5),Ve==="post")continue;let C=new dt(Ae,Q,Re),b=C.attributes.position,H=C.attributes.uv;for(let ne=0;ne<b.count;ne++){let J=bs(q,D+b.getX(ne),ue+b.getZ(ne));b.setY(ne,b.getY(ne)>0?Du(.002,J):0);let K=Math.floor(ne/4);H.setX(ne,H.getX(ne)*Du(1,Math.round((K<2?Re:Ae)/2.48)))}C.computeVertexNormals(),U(ke,C,16777215,D,0,ue);let ie=new Ct(Ae+.012,Re+.012).rotateX(-ti/2),ee=ie.attributes.position,le=ie.attributes.uv;for(let ne=0;ne<ee.count;ne++){let J=le.getX(ne),K=le.getY(ne);ee.setY(ne,bs(q,D+ee.getX(ne),ue+ee.getZ(ne))+.009),Ve==="deck"?le.setXY(ne,J*Ae/4,K*Re/4):q.az>0?le.setXY(ne,1-J,1-K):q.ax&&le.setXY(ne,K,q.ax>0?J:1-J)}if(ie.computeVertexNormals(),U(Ve==="deck"?Ne:te,ie,16777215,D,0,ue),Ve!=="ramp"){for(let ne of[-1,1]){for(let[J,K,fe]of[[Q-.12,.14,I],[Q-.057,.054,f],[.068,.048,y]])B(D,J,ue+ne*xe,Ae+.045,K,.035,fe,!0),B(D+ne*de,J,ue,.035,K,Re+.045,fe,!0);B(D,Q+.024,ue+ne*(xe-.108),Ae-.13,.018,.038,f,!0),B(D+ne*(de-.108),Q+.024,ue,.038,.018,Re-.13,f,!0),Re>7&&Math.sign(D)!==ne&&G(Fe[D<0?1:0],D+ne*(de+.028),.68,ue,4.45,.61,ne*ti/2)}Ae>=5&&ue!==0&&G(Fe[ue>0?1:0],D,Q*.51,ue-Math.sign(ue)*(xe+.031),Wv(Ae-.6,5.2),.64,ue<0?0:ti)}}let ye=s(384,384,q=>{q.translate(192,192);for(let[D,ue,de]of[[182,8,d],[166,15,"#187dab"],[141,4,m]])q.beginPath(),q.arc(0,0,D,0,2*ti),q.lineWidth=ue,q.strokeStyle=de,q.stroke();for(let D=0;D<4;D++){q.rotate(ti/2),q.lineWidth=15,q.strokeStyle=d;for(let ue of[84,120])q.beginPath(),q.moveTo(-46,ue-35),q.lineTo(0,ue),q.lineTo(46,ue-35),q.stroke()}}),Le=t({map:ye,alphaTest:.4}),$e=t({color:d,...V}),at=P(new yi(.858,.018,5,32).rotateX(ti/2));for(let{x:q,z:D}of l.pads){z(q,.035,D,1,.07,I),z(q,.047,D,1.018,.028,d,!0),F(Le,q,.076,D,1.97,1.97),F(he,q,.081,D,3.6,3.6);let ue=A($e,at,q,.2,D);ge(d,q,.18,D,1.97,.58),o.push(de=>{let xe=de*1.32%1;ue.position.y=.12+.46*xe,ue.scale.setScalar(1-.32*xe),$e.opacity=.81*(1-xe)})}let tt=s(192,192,(q,D,ue)=>{q.fillStyle=I,q.beginPath(),q.arc(96,96,92,0,2*ti),q.fill(),q.lineWidth=8,q.strokeStyle=S,q.stroke(),q.fillStyle=m,q.textAlign="center",q.font="96px Impactful",q.fillText("2\xD7",96,136)}),Tn=P(new _i(.435,32)),Ot=t({map:tt}),dn=P(new Rt(.46,.46,.125,24).rotateX(ti/2)),vn=v({color:S,emissive:8139778,flatShading:!0});for(let q of l.prizes){let{x:D,z:ue,y:de}=q,xe=new St;e.add(xe),xe.position.set(D,0,ue),A(vn,dn,0,0,0,xe);for(let Q of[-1,1])A(Ot,Tn,0,0,.067*Q,xe).rotation.y=Q<0?ti:0;ge(S,0,0,0,2.66,.67,xe),F(Ke,D,de+.032,ue,2.2,2.2),o.push(Q=>{xe.visible=!q.wait&&Math.hypot(D-n.boss.x,ue-n.boss.z)>1.25,xe.position.y=de+.87+.128*Lu(Q*3.82+D),xe.rotation.y=Q*2.14+D,xe.rotation.z=.145*Lu(3*Q)})}Qp(n,{surface:r,cylinder:z,stamp:U,painted:g,lit:_,box:B,glow:ge,flat:F,ao:j,pool:Ke,geo:P,material:v,mesh:A,scene:e,mat:t,maps:i,machines:o,light:Z,add:V,color:f,edge:y,black:I,gold:S,ivory:m,blue:d,tint:M,decal:G,label:be,slogans:Fe});for(let[q,D]of R){let ue=P(Jr(D));A(q,ue,0,0,0);for(let de of D)de.dispose()}}var aa=new k;function On(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;aa.copy(e),aa[i]=0,aa.normalize();let c=.5*o/(o+a),u=1-aa.angleTo(n)/l;return Math.sign(aa[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Fc=class n extends dt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,u=new k(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,x=h.length/6,y=new k,d=.5/o;for(let m=0,S=0;m<h.length;m+=3,S+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/x)){case 0:y.set(1,0,0),p[S+0]=On(y,c,"z","y",r,i),p[S+1]=1-On(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),p[S+0]=1-On(y,c,"z","y",r,i),p[S+1]=1-On(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),p[S+0]=1-On(y,c,"x","z",r,e),p[S+1]=On(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),p[S+0]=1-On(y,c,"x","z",r,e),p[S+1]=1-On(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),p[S+0]=1-On(y,c,"x","y",r,e),p[S+1]=1-On(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),p[S+0]=On(y,c,"x","y",r,e),p[S+1]=1-On(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{PI:Bn,sin:jt,cos:Nu,min:wi,max:Zs,exp:tm,pow:qv}=Math,Yt=1119012,ni=4542051,Ks=12176081,Ai=593176,am=16738828,Ou=16758315,nm=34177,Bu=6422517,fs,ca,Bc,jr,ha,im,Js=0,Oc=0,sm=0,Uu=0,Fu=0,Kr=0,la=0;function $r(n){let e=new St;return n.add(e),e.userData.pieces=[[],[]],e}function zu(n,e,t,i,s,r,o=0,a=0,l=0,c=0){let u=e.index?e.toNonIndexed():e;u.rotateX(o),u.rotateY(a),u.rotateZ(l),u.translate(i,s,r);let h=new He(t),f=new Float32Array(u.attributes.position.count*3);for(let p=0;p<f.length;p+=3)h.toArray(f,p);u.setAttribute("color",new zt(f,3)),n.userData.pieces[c].push(u)}function pt(n,e,t,i,s,r,o,a,l=0,c=0,u=0){zu(n,l?new Fc(r,o,a,1,l):new dt(r,o,a),e,t,i,s,0,0,c,u)}function Tt(n,e,t,i,s,r,o,a=0,l=12){zu(n,new Rt(r,r,o,l),e,t,i,s,Bn/2,0,0,a)}function lm(n){for(let[e,t]of n.userData.pieces.entries()){if(!t.length)continue;let i=e?new Ft({vertexColors:!0}):new ko({vertexColors:!0,specular:3421762,shininess:34,flatShading:!0});n.add(new ut(Jr(t),i));for(let s of t)s.dispose()}delete n.userData.pieces}function rm(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new Os(t);return i.colorSpace=Jt,i.magFilter=bt,i}function om(n){let e=$r(fs),t=$r(e),i=$r(e),s=$r(e),r=$r(e),o=n?nm:am,a=n?16766309:Bu,l=(...y)=>pt(e,...y);l(Yt,0,-.042,0,.138,.178,.219,.021),l(ni,0,.003,0,.141,.124,.181,.019),l(o,0,.008,.014,.148,.122,.15,.018),l(Ai,0,.013,.076,.14,.112,.052,.013),l(Ks,0,.014,.094,.129,.097,.024,.012),l(Yt,0,.015,.1,.121,.091,.02,.011),l(Ai,0,.019,.11,.108,.057,.009,.004),l(o,0,-.025,.101,.095,.01,.018,.003);for(let y of[-1,1]){let d=y*.073;l(Yt,d,0,-.035,.018,.085,.206,.005),l(o,d,.009,-.034,.023,.072,.186,.006),l(ni,d,.046,-.044,.017,.012,.155,.004),l(Ai,d*1.16,.014,-.038,.005,.027,.113);for(let m=0;m<5;m++)l(a,d*1.198,.014,-.08+m*.021,.003,.014,.012,0,0,1);for(let m of[-.021,.053])Tt(e,ni,y*.053,m,.111,.005,.005,0,6),Tt(e,Ai,y*.053,m,.114,.002,.002,0,6);l(Yt,y*.047,.074,-.036,.015,.034,.037,.004),l(a,y*.047,.08,-.016,.007,.008,.003,0,0,1)}for(let y of[-1,1]){l(Ai,y*.063,.061,-.093,.024,.015,.077,.004);for(let d=0;d<5;d++)l(Ou,y*.063,.069,-.122+d*.015,.023,.003,.008,0,0,1);Tt(e,Ks,y*.069,.053,.069,.012,.032,0,8),Tt(e,Ai,y*.069,.053,.087,.007,.006,0,6),l(ni,y*.047,.071,.026,.009,.007,.089),l(Yt,y*.047,.071,.042,.014,.011,.016,.002)}l(ni,0,.053,-.152,.075,.016,.14,.003);for(let y=0;y<8;y++)l(Yt,0,.065,-.212+.015*y,.071,.015,.009);pt(t,Ai,0,.062,.005,.076,.02,.158,.005),pt(t,o,0,.074,.009,.067,.017,.129,.005);for(let y=0;y<6;y++)pt(t,Yt,0,.083,-.041+.016*y,.046,.004,.009);pt(t,a,0,.074,.075,.047,.007,.003,0,0,1),pt(s,Yt,-.076,-.065,-.014,.066,.11,.129,.012),pt(s,ni,-.083,-.051,-.014,.068,.079,.112,.008),pt(s,Ai,-.09,-.049,-.014,.064,.058,.094,.006);for(let y=-1;y<=1;y++){let d=-.014+y*.03;pt(s,a,-.122,-.047,d,.01,.041,.02,.004,0,1),pt(s,Ks,-.121,-.021,d,.013,.01,.023,.003)}pt(s,o,-.088,-.093,-.014,.073,.021,.119,.004),Tt(r,Yt,-.053,-.083,-.187,.043,.135),zu(r,new Rt(.047,.058,.225,9),2630714,-.101,-.152,-.135,-.61,0,-.63),pt(r,ni,-.094,-.115,-.16,.072,.04,.091,.009,-.48),pt(r,o,-.094,-.105,-.16,.071,.012,.074,.004,-.48);for(let y=0;y<4;y++)pt(r,Yt,-.065,-.05,-.235+y*.025,.049,.068,.023,.01,-.2),pt(r,ni,-.083,-.04,-.235+y*.025,.016,.025,.021,.006,-.3);if(pt(r,3288132,-.074,-.026,-.161,.037,.077,.042,.013,-.37),n){pt(e,nm,0,-.01,-.202,.194,.143,.22,.024),pt(e,Yt,0,.046,-.218,.176,.041,.176,.013);for(let y of[-1,1]){pt(e,Ks,.049*y,.058,-.216,.063,.024,.166,.006),pt(e,Ai,.049*y,.071,-.216,.042,.006,.148,.003),pt(i,10897176,.05*y,.067,-.213,.029,.112,.122,.011),pt(i,16758088,.05*y,.069,-.213,.031,.097,.11,.009),pt(i,13070630,.05*y,.113,-.213,.047,.023,.129,.011),pt(i,16762474,.05*y,.116,-.213,.039,.023,.116,.009);for(let d=-2;d<=2;d++)pt(i,11752733,.05*y,.127,-.213+.018*d,.026,.004,.007);for(let d=-1;d<=1;d++){let m=d*.049;Tt(r,Yt,y*.049,m,-.375,.026,.162);for(let S=0;S<4;S++)Tt(r,16736790,y*.049,m,-.322-.022*S,.027,.01,1);Tt(r,ni,y*.049,m,-.425,.032,.042),Tt(r,Ou,y*.049,m,-.438,.033,.011)}pt(e,Ks,y*.095,.006,-.187,.022,.106,.173,.008);for(let d=0;d<5;d++)pt(e,Yt,y*.105,.01,-.253+d*.029,.009,.077,.018,.004)}}else{Tt(e,ni,0,0,-.165,.069,.099),Tt(e,Yt,0,0,-.212,.075,.038),Tt(e,o,0,0,-.235,.073,.022),Tt(e,a,0,0,-.248,.067,.006,1);for(let y=0;y<6;y++){let d=jt(Bn*y/3)*.046,m=Nu(Bn*y/3)*.046;Tt(i,ni,d,m,-.363,.021,.213),Tt(i,Yt,d,m,-.338,.017,.119),Tt(i,a,d,m,-.35,.018,.063,1);for(let S of[-.27,-.306,-.393,-.458])Tt(i,Ks,d,m,S,.022,.011)}for(let y of[-.28,-.42]){Tt(i,Yt,0,0,y,.077,.042),Tt(i,o,0,0,y,.078,.024);for(let d=0;d<12;d++){let m=Bn*d/6;pt(i,Ai,jt(m)*.077,Nu(m)*.077,y,.017,.006,.026,0,-m)}}Tt(i,Yt,0,0,-.469,.072,.024),Tt(i,a,0,0,-.477,.073,.006,1)}for(let y of[e,i,s,t,r])lm(y);let c=rm(240,112),u=new ut(new Ct(.094,.046),new Ft({map:c}));u.position.set(0,.018,.115),e.add(u);let h=rm(256,256),f=h.image.getContext("2d");f.translate(128,128);let p=f.createRadialGradient(0,0,1,0,0,124);for(let[y,d]of[[0,"#fff"],[.22,"#fffae9"],[.42,n?"#ffdc42":"#aaffff"],[.72,n?"#f94f19":"#17beff"],[1,"#20103e00"]])p.addColorStop(y,d);f.beginPath();for(let y=0;y<32;y++){let d=y*Bn/16,m=y%2?29+y*57%17:83+y*39%42;f.lineTo(m*Nu(d),m*jt(d))}f.closePath(),f.fillStyle=p,f.fill(),f.globalAlpha=.4,f.fillRect(-128,-128,256,256);let x=new Gt(new Ut({map:h,depthTest:!1,depthWrite:!1,blending:It}));return x.position.set(0,0,-.51),e.add(x),{root:e,wheel:i,feed:s,slide:t,arm:r,lcd:c,flash:x}}function Yv(n,e,t){let i=e.reload?"LOAD":String(e.ammo).padStart(2,"0"),s=e.streak%8===7,r=i+":"+e.charge+":"+s;if(r===n.last)return;n.last=r;let o=n.lcd.image.getContext("2d"),a=s?"#f690ff":e.charge===10?"#ff48c8":t?"#ffbd3e":"#5ffff0";o.fillStyle="#020717",o.fillRect(0,0,240,112),o.fillStyle=a,o.font="74px Impactful",o.fillText(i,9,78,102),o.font="bold 29px Display",o.fillText(s?"POWER":t?"PANINI":"CC-9000",126,39,102),o.fillStyle="#fff2da",o.fillText(s?"SHOT":e.charge===10?"ALL!":"REPLY",126,73,102);for(let l=0;l<10;l++)o.fillStyle=l<e.charge?a:"#263441",o.fillRect(7+23*l,91,19,13);n.lcd.needsUpdate=!0}function Zv(){fs=new Fs,ca=new qt(56,1,.012,4),Bc=[om(!1),om(!0)],fs.add(new zs(16448255,9606600,1.35));for(let[n,e,t,i,s]of[[16772569,2.33,-1,3,1],[6736639,3,2,1,-3],[16749410,1.25,-2,-1,-2]]){let r=new ls(n,e);r.position.set(t,i,s),fs.add(r)}jr=new ks(Bu,0,1.5),fs.add(jr),ha=Array.from({length:9},()=>{let n=$r(fs);return Tt(n,Ou,0,0,0,.006,.026,0,7),Tt(n,Yt,0,0,.005,.0063,.006),Tt(n,Ks,0,0,-.012,.0067,.004),lm(n),n.visible=!1,n})}function cm(n,e,t){if(e.result)return;fs||Zv();let i=e.time,s=wi(.08,Zs(0,i-sm)),r=e.p;if(im!==e){im=e,Js=0,Oc=0,Uu=r.a,Fu=r.pitch,Kr=la=0;for(let P of ha)P.visible=!1}sm=i,ca.aspect!==t&&(ca.aspect=t,ca.updateProjectionMatrix());let o=!!e.gun,a=i-e.shotAt,l=i-e.swapAt;(l>.075||e.recoil)&&(Js=+o),Bc[0].root.visible=!Js,Bc[1].root.visible=!!Js;let c=Bc[Js],u=wi(1,t*1.1),h=e.reload/1.04,f=jt(Bn*h),p=l<.18?jt(l/.18*Bn):0,x=e.bolt>.11,y=jt(Bn*e.rush/.235),d=jt(wi(Bn,a*(o?20:38)))*tm(-a*(o?8:13))*(x?1.28:1),m=jt(e.stinger/.49*Bn)*jt(e.enemyBearing-r.a),S=o&&a<.43?Zs(0,jt((a-.115)*10)):0,I=jt(a*32)*tm(-a*8),M=r.grounded?e.walk:0,R=e.bob,v=Zs(-1,wi(1,r.vy*.12)),g=jt(e.land*Bn/.205),_=jt(r.a-Uu);Kr+=(Zs(-.064,wi(.064,_*.48))-Kr)*wi(1,s*17),la+=(Zs(-.035,wi(.035,(r.pitch-Fu)*.44))-la)*wi(1,s*17),Fu=r.pitch,Uu=r.a;let L=(e.impact/.45)**2,T=-v*.136-L*e.thump*.38-f*.81+.048*jt(R)*M+Kr*1.8+I*.098-m*.34-.11*S-.24*y;c.root.scale.setScalar(.94*u),c.root.rotation.set(.082+d*(o?.27:.13)-f*.06+la,.171+f*.36+Kr,T,"YXZ"),c.root.position.set((.158+.009*jt(R)*M+Kr*.52-f*.014+.03*m+.035*y)*u*wi(1,t*1.12),-.185*u-.029*v-.048*g-.086*L-(1-u)*.155-.097*p-.018*f+.008*jt(2*R)*M+.003*jt(2.3*i)-la-.049*y+.004*I-.011*S,(-.483+d*(o?.058:.031))*Zs(.82,u)),c.slide.position.z=d*.06+f*.055,c.feed.position.set(-f*.045,-qv(f,3)*.19,.016*f),c.arm.position.z=S*.092+f*.047,Js?c.wheel.position.y=.061*I-f*.055:c.wheel.rotation.z=(e.rounds-Math.exp(-a*19))*Bn/3,Yv(c,e,Js);let E=Zs(0,1-a/(o?.127:.086));if(jr.intensity=E*(o?.76:.42),E&&(jr.color.setHex(x?14032639:o?am:Bu),c.flash.material.color.setHex(x?16740858:16777215),c.flash.getWorldPosition(jr.position),jr.position.y+=.11,c.flash.material.rotation=i*21,c.flash.material.opacity=wi(1,E*1.7),c.flash.scale.setScalar(u*(x?.57:o?.425:.262)*Math.sqrt(E))),c.flash.visible=E>0,Oc!==e.rounds){Oc=e.rounds;for(let P=0;P<(o?3:1);P++){let A=ha[(Oc*2+P)%ha.length];A.visible=!0,A.at=i,A.v=.67+Math.random()*.4,A.side=P===1?1:-1,A.speed=.54+Math.random()*.57}}for(let P of ha)if(P.visible){let A=i-P.at;if(A>.49){P.visible=!1;continue}P.position.set((.105+P.side*P.speed*A)*u,(-.127+P.v*A-3.3*A*A)*u,(-.52+A*.38)*u),P.rotation.set(A*22,A*17+P.speed,A*13)}n.autoClear=!1,n.clearDepth(),n.render(fs,ca),n.autoClear=!0}var{sin:ku,cos:hm,PI:ua}=Math;function Wi(n,e,t,i={}){let s=new ut(e,new Ft({color:t,...i}));return n.add(s),s}function Jv(n,e){let t=new kt,i=new zt(new Float32Array(66),3),s=[];for(let o=0;o<20;o+=2)s.push(o,o+1,o+2,o+2,o+1,o+3);t.setAttribute("position",i),t.setIndex(s);let r=Wi(n,t,6815743,{side:$t,transparent:!0,opacity:.68,blending:It,depthWrite:!1});return r.frustumCulled=!1,r.redraw=o=>{t.setDrawRange(0,o.trail.length*6),r.material.color.setHex(o.reflected?16759047:e?4845055:1861870);for(let a=0;a<=o.trail.length;a++){let l=a?o.trail[a-1]:o,c=o.trail[a]||l,u=l===c?o.yaw:Math.atan2(l.x-c.x,c.z-l.z),h=1-a/11,f=(e?.048:.31)*h,p=e*.386*h;i.setXYZ(a*2,l.x+hm(u)*(p-f),l.y-.035-f*.45,l.z+ku(u)*(p-f)),i.setXYZ(a*2+1,l.x+hm(u)*(p+f),l.y-.035+f*.45,l.z+ku(u)*(p+f))}i.needsUpdate=!0},r}function Kv(n,e){let t=new St,i=new St;t.add(i);let s=Wi(i,new Rt(.469,.458,.09,48),1057619),r=Wi(i,new Rt(.479,.479,.032,48),16747308),o=[];for(let u of[-1,1]){let h=Wi(i,new _i(.459,56),16777215,{map:n.planet,side:$t});h.position.y=.049*u,h.rotation.x=-ua/2;let f=Wi(i,new yi(.463,.015,6,56),14483454);f.rotation.x=ua/2,f.position.y=.042*u,o.push(f)}let a=Wi(i,new yi(.47,.016,5,14,.8),16777215);a.rotation.x=ua/2,a.position.y=.056;let l=Wi(t,new Ct(1.9,1.14),16777215,{map:e,transparent:!0,depthWrite:!1});l.rotation.x=-ua/2;let c=[-1,0,1].map(u=>Jv(t,u));return t.sync=u=>{i.position.set(u.x,u.y,u.z),i.rotation.set(u.bank,-u.yaw+ua,.25*u.side*ku(u.age*7),"YXZ");for(let h of i.children)(h.material.map||h===a)&&(h.rotation.z=u.side*u.age*(u.reflected?24:14));s.material.color.setHex(u.reflected?10238217:1057619),r.material.color.setHex(u.reflected?16777215:16749353);for(let h of o)h.material.color.setHex(u.reflected?16768050:10944511);l.position.set(u.x,.021,u.z);for(let h of c)h.redraw(u)},t}function $v(n){let e=new St,t=Wi(e,new dt(.041,.041,.61),16776110);t.position.z=-.29;let i=Wi(e,new dt(.074,.074,.76),16736288,{transparent:!0,opacity:.51,depthWrite:!1,blending:It});i.position.z=-.37;let s=new Gt(new Ut({map:n.fire,transparent:!0,depthWrite:!1,blending:It}));return s.scale.setScalar(.36),e.add(s),e.sync=r=>{e.position.set(r.x,r.y,r.z),e.rotation.y=Math.atan2(r.vx,r.vz)},e}function um(n,e,t){return n.disc?Kv(e,t):$v(e)}var{sin:ii,cos:fm,PI:Qr,min:jv,max:Qv}=Math,zc=["michael","sean","yehuda","tal","yaron","yariv"];function dm(n,{scene:e,mat:t,maps:i,surface:s,canvas:r,machines:o,shadows:a}){let l=i["case"+n.level],c=t({map:a,transparent:!0,depthWrite:!1,opacity:.9}),u=t({map:a,transparent:!0,depthWrite:!1,opacity:.45}),h=M=>(s.push(M),M),f=h(new Ct(1,1).rotateX(-Qr/2)),p=h(new dt(1,.028,1)),x=[16744514,5439481].map(M=>t({color:M}));function y(M,R,v,g,_,L){let T=new ut(R,v);return M.add(T),T.position.set(g,_,L),T}let d=h(new dt),m=[];for(let M of[.55,.41,1,.32,.94,.77])for(let R of[1,1,.67,.67])m.push(M*R,M*R,M*R);d.setAttribute("color",new ct(m,3));let S=r(256,256,M=>{M.strokeStyle="#130a1c",M.lineWidth=7;for(let R=0;R<8;R++){M.beginPath(),M.moveTo(136,124);for(let v=1;v<=6;v++){let g=R*.785+ii(R+v*3.8)*.16;M.lineTo(136+34*v*fm(g),124+34*v*ii(g))}M.stroke()}});for(let M of n.room.blocks){let R=new St,v=M.r*2;e.add(R),R.position.set(M.x,0,M.z);let g=t({map:l,vertexColors:!0});y(R,d,g,0,M.height*.5,0).scale.set(v,M.height,v);let _=y(R,d,t({map:S,transparent:!0,depthWrite:!1}),0,M.height*.5,0);_.scale.set(v+.005,M.height+.006,v+.005),y(R,p,x[M.loot],0,.054,0).scale.set(v+.03,1,v+.03),y(R,f,c,0,.009,0).scale.setScalar(v*2.18),y(R,f,u,0,.012,0).scale.setScalar(v*2.54);let L=y(R,f,t({map:i.fire,color:x[M.loot].color,transparent:!0,depthWrite:!1,blending:It,opacity:.45}),0,.019,0);L.scale.set(v*1.75,1,v*2.2),o.push(T=>{R.visible=M.hp>0,R.visible&&(g.color.setRGB(1+M.flash*24,1+M.flash*17,1+M.flash*13),L.material.opacity=.28+.1*ii(T*4+M.x)+M.flash,R.rotation.z=M.flash*.14*ii(T*85),_.visible=M.hp===1)})}if([0,4,6,7].includes(n.level)){let M=r(8,64,v=>{let g=v.createLinearGradient(0,0,0,64);g.addColorStop(0,"#ffffff"),g.addColorStop(.32,"#ffffff66"),g.addColorStop(1,"#ffffff00"),v.fillStyle=g,v.fillRect(0,0,8,64)}),R=h(new Rt(.085,1.44,5.55,12,1,!0).translate(0,-2.775,0));for(let v of[-1,1]){let g=y(e,R,t({map:M,color:n.data.color,transparent:!0,depthWrite:!1,blending:It}),v*n.room.w*.49,5.79,-n.room.h*.34);o.push(_=>{g.rotation.z=-v*(.39+ii(_*.97)*.33),g.rotation.x=-.12*ii(_*.84),g.material.opacity=.157+n.boss.pulse*.68})}}}function pm(n,e){e.spark=n(256,256,t=>{t.translate(128,128);for(let[i,s]of[[1,"#f56012"],[.86,"#ffd020"],[.59,"#fffce9"]]){t.beginPath();for(let r=0;r<24;r++){let o=r*Qr/12,a=(r%2?30:r%4?78:124)*i;t.lineTo(fm(o)*a,ii(o)*a)}t.closePath(),t.fillStyle=s,t.fill()}}),e.ball=n(128,128,t=>{let i=t.createRadialGradient(49,44,3,65,65,53);i.addColorStop(0,"white"),i.addColorStop(.48,"#ffffec"),i.addColorStop(.76,"#ffd445"),i.addColorStop(1,"#de451d"),t.beginPath(),t.arc(64,64,55,0,Qr*2),t.fillStyle=i,t.fill(),t.strokeStyle="#581226",t.lineWidth=4,t.stroke()}),e.meeting=n(256,256,t=>{t.translate(128,128),t.rotate(-.15),t.fillStyle="#141029",t.fillRect(-105,-95,210,190),t.fillStyle="#fff0ba",t.fillRect(-99,-88,198,176),t.fillStyle="#ee2e41",t.fillRect(-99,-88,198,57),t.textAlign="center",t.fillStyle="#fff",t.font="40px Display",t.fillText("DAILY",0,-46),t.fillStyle="#1a1238",t.font="80px Impactful",t.fillText("06:00",0,61);for(let i of[-68,68])t.fillRect(i,-108,14,32)})}function mm(n,e){let{move:t,wind:i,rush:s,strike:r,recover:o}=n;return i?n.type==="sean"?e<.18?0:e<.37?1:e<.59?2:e<.79?3:4:n.type==="tal"?e<.13?0:e<.67?1+Math.floor(e*11)%2:3:n.type==="yehuda"?e<.15?0:e<.33?1:e<.57?2:e<.8?3:4:n.type==="michael"?e<.18?0:e<.53?1:e<.89?2:3:e<.18?0:e<.4?1:e<.79?2:3:n.type==="michael"&&t==="clinch"?s?s>.26?4:5:n.anim>.445?4:n.anim>.36?5:o>.28?6:o?7:0:n.type==="yaron"&&t==="smash"&&s?s>.28?4:5:n.type==="sean"||n.type==="yehuda"?r?5:o>.29?6:o?7:0:r?r>.115?4:5:o>.38?5:o>.19?6:o?7:0}function gm(n,e,t,i){let s=n.speed>.4&&!n.wind&&!n.recover,r=n.type==="michael"||n.type==="yaron",o=n.rush?ii(Qr*n.rush/.49):0,a=r&&!s?i===3&&n.wind?Qv(0,e-.86)*1.77:i===4?.24:i===5?.089:0:0,l=s?.029*Math.abs(ii(n.stride*2*Qr)):.014*(1+ii(t*4.9)),c=n.wind?-.038*ii(Qr*e):n.strike*.14-n.hit*.31;return{up:l+a+o*.13,tilt:(s?-n.dir*.046*jv(1,n.speed/3):0)+n.hit*.62*n.turn,scale:c}}var{sin:eo,PI:xm}=Math;function kc(n,e,t,i,s){let r=new ut(new dt(e,t,i),new Ft({color:s,transparent:!0,depthWrite:!1,blending:It}));return n.add(r),r}function _m(n,e,t){let i=e.id==="scan"||e.id==="cross",s=e.id==="carpet"||e.id==="upgrade";if(!e.r)s&&(n.base.material.map=t.carpet),n.rails=[-1,1].map(r=>{let o=kc(n,.024,.034,e.d,s?16768083:16733248);return o.position.x=r*(e.w/2-.025),o}),i&&(n.scanner=kc(n,.029,1.25,e.d,16717339),n.scanner.position.y=.628,n.laser=kc(n,.046,.046,e.d,16741213));else if(e.id==="hatch"||e.id==="sync"||e.id==="pto"||e.drum){let r=e.drum?"note":e.id==="hatch"?2:"meeting";n.holo=new Gt(new Ut({map:t[r],transparent:!0,depthWrite:!1})),n.add(n.holo)}}function ym(n,e,t,i,s){let r=n.time;if(e.rails){for(let o of e.rails)o.position.y=s?.03+.48*(1-i):.23+.08*eo(r*16),o.material.opacity=s?i:.88;e.scanner&&(e.scanner.position.x=.47*t.w*eo(i*xm*4),e.laser.position.set(e.scanner.position.x,.62+.57*eo(r*14),0),e.scanner.material.opacity=s?.51*i:.21,e.laser.material.opacity=s?i:.89)}if(e.holo){let o=Math.hypot(n.p.x-t.x,n.p.z-t.z);e.holo.visible=o>1.12,e.holo.scale.setScalar((.81+i*.14)*(t.drum?.62:1)),e.holo.position.y=.4+i**2*.72+.06*eo(r*12),e.holo.material.rotation=.15*eo(r*6),e.holo.material.opacity=s?i:.87}t.r&&(e.clock||(e.clock=new ut(new Bo(.941,1,44),new Ft({color:16772769,transparent:!0,depthWrite:!1,side:$t})),e.clock.rotation.x=-xm/2,e.add(e.clock)),e.clock.position.y=s?.17+.18*(1-i):.051,e.clock.scale.setScalar(t.r*(s?2-i:i)),e.clock.material.opacity=s?i:.88)}function vm(n,e){e.carpet=n(256,2048,(t,i,s)=>{t.fillStyle="#ac0020",t.fillRect(0,0,i,s),t.fillStyle="#ffdf73";for(let r of[2,12,i-6,i-16])t.fillRect(r,0,4,s);t.font="76px Impactful",t.textAlign="center";for(let r=0;r<13;r++)t.fillText("VIP",128,107+r*157),t.fillRect(81,120+r*157,94,3)}),e.note=n(128,128,t=>{t.lineWidth=9,t.font="bold 127px serif",t.textAlign="center",t.strokeStyle="#320418",t.strokeText("\u266B",64,108),t.fillStyle="#fff048",t.fillText("\u266B",64,108)})}function Sm(n,e,t,i){let s=n.boss;if(!(!n.result&&s.type==="yehuda"&&(s.wind&&t>.77||s.strike))){e.ray&&(e.ray.visible=e.source.visible=!1);return}e.ray||(e.ray=kc(e,.017,.017,1,16724002),e.source=new Gt(new Ut({map:i.fire,blending:It,transparent:!0,depthWrite:!1})),e.add(e.source));let o=.37*Math.cos(s.aim)+.18*Math.sin(s.aim),a=.37*Math.sin(s.aim)-.18*Math.cos(s.aim),l=s.target.x-s.x-o,c=s.target.z-s.z-a;e.ray.position.set(o+.435*l,.99,a+.435*c),e.ray.scale.z=.87*Math.hypot(l,c),e.ray.rotation.y=Math.atan2(l,c),e.ray.visible=e.source.visible=!0,e.ray.material.opacity=.57+.29*eo(n.time*42),e.source.position.set(o,.99,a),e.source.scale.setScalar(s.strike?.53:.33)}var{min:Qt,max:io,cos:un,sin:Ze,floor:Pt,PI:Lt}=Math,Gu=16777215,e1=new Ho,Oe={},hn=new Map,Gc=new Map,Hu=[],ds=[],fn,$s,wt,xa=[],pa=[],Mm=[],no,ma,fa,t1=n=>"assets/"+n+".webp";function Wu(n){return n.colorSpace=Jt,n.magFilter=Kt,n.minFilter=Vi,n.anisotropy=2,n.needsUpdate=!0,n}function _n(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=Wu(new Os(i));return Mm.push(s),s}function Ei(n,e,t,i,s){let r=n.clone();return r.repeat.set(i,s),r.offset.set(e,1-t-s),Wu(r)}async function n1(n){for(let e=0;e<3;e++)try{return await e1.loadAsync(t1(n))}catch(t){if(e===2)throw t;await new Promise(i=>setTimeout(i,300*(e+1)))}}var bm=Promise.all(["cases","stampgal","callgal",...["A","B","C","D","E"].map(n=>"recoil"+n),...zc.map(n=>"act-"+n),...ai,"jesse",...[...ai,"jesse"].map(n=>"run-"+n),"tlv","gags","show-elad","show-gal","reserve","planet","fling","miluim","band","amp","arena0","arena1","arena2","side0","side1","side2","loot"].map(async n=>{let e=Wu(await n1(n));if(ai.includes(n)||n==="jesse"||n==="reserve")for(let t=0;t<6;t++)Oe[n+t]=Ei(e,t%3/3+.001,Pt(t/3)*.5+.001,1/3-.002,.498);else if(n.startsWith("show-"))for(let t=0;t<6;t++)Oe[n+t]=Ei(e,t%3/3+.001,Pt(t/3)*.5+.001,1/3-.002,.498);else if(n==="gags"){Oe.gagArt=e.image;for(let t=0;t<9;t++)Oe["gag"+t]=Ei(e,t%3/3+.002,Pt(t/3)/3+.002,1/3-.004,1/3-.004)}else if(n==="cases")for(let t=0;t<9;t++)Oe["case"+t]=Ei(e,t%3/3+.001,Pt(t/3)/3+.001,1/3-.002,1/3-.002);else if(n.startsWith("recoil")||n==="stampgal"||n==="callgal"||n.startsWith("act-")||n==="fling"||n==="band"||n.startsWith("run-"))for(let t=0;t<8;t++){let i=t%4*.25+.001,s=Pt(t/4)*.5+.001;Oe[n+t]=Ei(e,i,s,.248,.498),Oe[n+t+"L"]=Ei(e,i+.248,s,-.248,.498)}else if(n==="tlv")for(let t=0;t<9;t++)Oe["wall"+(9+t)]=Ei(e,t%3/3+.004,Pt(t/3)/3+.004,1/3-.008,1/3-.008);else if(n==="loot")for(let t=0;t<16;t++)Oe[t]=Ei(e,t%4*.25+.002,Pt(t/4)*.25+.002,.246,.246);else if(n.startsWith("arena"))for(let t=0;t<3;t++)Oe["vista"+(+n.slice(-1)*3+t)]=Ei(e,.002,t/3+.006,.996,1/3-.012);else if(n.startsWith("side"))for(let t=0;t<3;t++)Oe["wing"+(+n.slice(-1)*3+t)]=Ei(e,.002,t/3+.008,.996,1/3-.016);else Oe[n]=e})).then(()=>!0).catch(()=>!1);function Zt(n){let e=new Ft(n);return pa.push(e),e}function da(n,e,t,i,s,r=0){e.rotateY(r),e.translate(t,i,s),no.has(n)||no.set(n,[]),no.get(n).push(e)}function i1(n,e,t,i,s,r,o){da(n,new Ct(s,r),e,t,i,o)}function Tm(n,e,t,i=0){let s=e==="elad"?3.2:2.58,r={h:e,clock:Qt(t,4.36),age:io(0,t-s),activated:t>=s?1:-1};n.save(),vf(n,r,Oe.gagArt);let o=e==="jesse"?[0,1,2,3,4,5,4,3][Pt(t*4)%8]:yf(r),a=["gal","elad"].includes(e)?"show-"+e:e;e==="gal"&&r.age>.57&&(r.age<1.82?(a="callgal",o=[0,1,1,1,2,3,4,5,6,7][Qt(9,Pt((r.age-.57)*8))]):(a="reserve",o=[0,1,2,3,2,2,3,2,1,0][Qt(9,Pt((r.age-1.82)*7.5))])),e==="daniel"&&(a="band");let l=e==="daniel"?-8:-27,c=0;if(zc.includes(e)&&t>1.07){a="act-"+e;let y=[0,0,1,1,2,1,2,2,3,3,3,3],d=[4,4,5,5,6,6,7,7,7,7,7,0,1,2,3,4,5,6,7,7,7,7,7,7,7,7];o=r.activated<0?y[Qt(11,Pt((t-1.07)*8))]:d[Qt(25,Pt(r.age*8))],(e==="michael"||e==="yaron")&&(c=39*io(0,Ze((t-s+.13)*5.2)),l+=c*.85)}if(e==="jesse"){if(t<.97&&!i)a="run-jesse",o=Pt(t*13)%8,l=-320+300*(1-(1-t/.97)**2);else if(i){o=[1,2,3,4,5,0][Qt(5,Pt((1-i)*6))],c=39*Ze(Lt*i),n.font="bold 48px sans-serif",n.fillStyle="#ff7997";for(let y=0;y<3;y++)n.fillText("\u2665",57+y*92,106+19*Ze(8*i+y)-73*(1-i))}}let u=e==="daniel"||a==="callgal"||a==="run-jesse"||a.startsWith("act-")?4:3,h=Oe[a+o].image,f=h.width/u,p=h.height/2,x=e==="jesse"?338:e==="daniel"?345:378;n.imageSmoothingEnabled=!1,n.drawImage(h,o%u*f,Pt(o/u)*p,f,p,l,417-x-c-ga(Ze(t*(e==="jesse"?7:5)))*6,x,x),n.restore()}function s1(n,e){let{color:t,base:i,wall:s,emblem:r,room:o}=n.data,a=Zt({color:t}),l=Zt({color:592664}),c=Zt({color:16775124}),u=Zt({color:i}),h=Zt({color:new He(t).multiplyScalar(.34)}),f=Zt({color:3224650}),p=Zt({color:[12994303,898303,16725037,16756264,16728590,16717627,13998434,12333085,2871551][s]}),x=_n(2048,2048,(T,E)=>{let P=E/2;T.fillStyle=i,T.fillRect(0,0,E,E);let A=T.createRadialGradient(P,P,60,P,P,994);A.addColorStop(0,"#00001582"),A.addColorStop(.69,"#09081938"),A.addColorStop(.91,"#01061e84"),A.addColorStop(1,"#000011ee"),T.fillStyle=A,T.fillRect(0,0,E,E);let U=[0,2,6,7].includes(s);for(let F=0;F<E;F+=U?48:192)for(let G=U?F/48%3*128-384:0;G<E;G+=U?384:192){let V=U?48:192,Z=U?384:192;if(T.fillStyle="rgba(0,0,23,"+Math.random()*.21+")",T.fillRect(G,F,Z,V),T.strokeStyle="#09081dba",T.lineWidth=3,T.strokeRect(G,F,Z,V),T.lineWidth=1,T.strokeStyle=t+"40",T.strokeRect(G+3,F+3,Z-6,V-6),!U)for(let oe of[8,184])for(let ge of[8,184])T.fillStyle="#060817b0",T.fillRect(G+oe,F+ge,5,5)}for(let F=0;F<51e3;F++)T.fillStyle=F%2?"#fffff408":"#00001714",T.fillRect(Math.random()*E,Math.random()*E,U?52:3,2);T.translate(P,P);for(let F=0;F<4;F++){T.rotate(Lt/2),T.save(),T.beginPath(),T.moveTo(-P,-P),T.lineTo(P,-P),T.lineTo(0,0),T.closePath(),T.clip(),T.globalAlpha=.17,T.drawImage(Oe["vista"+s].image,0,(s%3+.01)*Oe["vista"+s].image.height/3,Oe["vista"+s].image.width,Oe["vista"+s].image.height*.325,-P,-90,E,-P+90),T.restore();for(let G of n.room.terrain){if(F||G.style!=="post")continue;let V=G.x*P/n.room.w,Z=G.z*P/n.room.h,oe=T.createRadialGradient(Z,-V,0,Z,-V,300);oe.addColorStop(0,t+"85"),oe.addColorStop(.32,t+"2a"),oe.addColorStop(1,t+"00"),T.fillStyle=oe,T.fillRect(Z-300,-V-300,600,600)}for(let[G,V]of[[655,5],[670,2],[729,9]])T.fillStyle=t+"b0",T.fillRect(-G,-G,2*G,V);T.fillStyle=t+"80";for(let G=-590;G<620;G+=41)T.fillRect(G,-704,23,7);T.font="35px Code",T.fillStyle="#fff5ce8c",T.textAlign="center",T.fillText(o.toUpperCase(),0,-574)}if(s===0||s===6){T.fillStyle=s?"#68132dbc":"#400c61c4",T.fillRect(-198,-E,396,2*E);for(let F of[-1,1])T.fillStyle=t+"9b",T.fillRect(F*188,-E,4,2*E),T.fillRect(F*180,-E,2,2*E)}s===8&&(T.strokeStyle="#f5dfff95",T.lineWidth=5,T.strokeRect(-533,-582,1066,1164),T.fillRect(-2,-582,4,1164));for(let[F,G,V]of[[477,.55,5],[461,.49,2],[405,.52,15],[226,.78,6],[212,.41,2]])T.globalAlpha=G,T.strokeStyle=t,T.lineWidth=V,T.setLineDash(F===405?[4,35.76]:[]),T.beginPath(),T.arc(0,0,F,0,2*Lt),T.stroke();let B=Oe[r],z=B.image;T.globalAlpha=.43,T.drawImage(z,z.width*B.offset.x,z.height*(1-B.offset.y-B.repeat.y),z.width*B.repeat.x,z.height*B.repeat.y,-148,-148,296,296)});x.anisotropy=8;let y=Zt({map:x});da(y,new Ct(10,10).rotateX(-Lt/2),0,0,0);let d=s===4?Oe.amp:Oe["vista"+s],m=Zt({map:Oe["wing"+s],color:15130868}),S=Zt({map:d}),I=s===2||s===7,M=_n(128,300,T=>{let E=T.createLinearGradient(0,0,0,300);E.addColorStop(0,I?"#3aaefe":"#0a0816"),E.addColorStop(1,I?"#cdfaff":i),T.fillStyle=E,T.fillRect(0,0,128,300)}),R=Zt({map:M});da(R,new Ct(12,12).rotateX(Lt/2),0,4.42,0);let v=Zt({map:Oe[r],transparent:!0,alphaTest:.12});if(ds=[],s===0){let T=a.color.clone(),E=p.color.clone(),P=!1;ds.push(A=>{let U=n.boss.reserve;U!==P&&(P=U,S.map=U?Oe.miluim:d,m.color.setHex(U?9350022:15130868),y.color.setHex(U?10010752:16777215),U?(a.color.setHex(16756023),p.color.setHex(15803938)):(a.color.copy(T),p.color.copy(E)));let B=1+Math.max(0,1-ga(n.boss.change-.49)*4)**2*.85;S.color.setScalar(B),U&&p.color.setRGB(.69+.3*Ze(A*11),.035,.02)})}if(s===4){let T=[-1,1].map(E=>{let P=[];for(let A=0;A<5;A++){let U=new ut(new dt(.069,1,.046),Zt({color:A%2?16759863:16724849}));U.position.set(E*(2.73+.106*A),.85,-4.71),xa.push(U.geometry),e.add(U),P.push(U)}return P});ds.push(E=>{let P=(n.boss.pulse/.31)**1.7;S.color.setRGB(.8+.38*P,.71+.32*P,.77+.37*P),p.color.setRGB(1,.03+.36*P,.15+.66*P);for(let A of T)A.forEach((U,B)=>{let z=U.scale.y=.08+(.22+P*.66)*(.6+.4*Ze(E*10+B*2.1));U.position.y=.36+z*.5})})}let g=_n(2048,72,()=>{});fa={tex:g,last:""};let _=Zt({map:g});for(let T=0;T<4;T++){let P=function(B,z,F,G,V,Z){i1(B,z*un(E)+G*Ze(E),F,-z*Ze(E)+G*un(E),V,Z,E)},A=function(B,z,F,G,V,Z,oe){da(B,new dt(V,Z,oe),z*un(E)+G*Ze(E),F,-z*Ze(E)+G*un(E),E)},U=function(B,z,F,G,V,Z,oe=V,ge=12){da(B,new Rt(oe,V,Z,ge),z*un(E)+G*Ze(E),F,-z*Ze(E)+G*un(E),E)},E=T*Lt/2;P(T?m:S,0,2.15,-5,10,3.94),P(R,0,4.21,-5.01,10,.55),A(l,0,.138,-4.89,10,.32,.23),A(h,0,.285,-4.82,10,.045,.22),A(a,0,.175,-4.747,10,.032,.06),A(p,0,.045,-4.76,10,.045,.11),A(l,0,4.13,-4.91,10,.36,.29),A(h,0,3.96,-4.86,10,.07,.3),A(a,0,3.92,-4.735,10,.029,.07),P(_,0,4.142,-4.755,9.32,.295);for(let B of[-4.65,4.65]){A(l,B,2.12,-4.753,.51,4.24,.47),A(u,B,2.1,-4.706,.42,4.2,.49),A(h,B,2.1,-4.46,.27,4,.06),A(a,B,2.1,-4.42,.048,4,.03);for(let z of[.22,.59,3.67,4.03])A(h,B,z,-4.7,.62,.17,.66),A(a,B,z+.072,-4.69,.64,.017,.67)}if(T===2){let B=Zt({map:Oe["wall"+[9,11,17,11,16,15,12,10,17][s]]});A(l,0,1.58,-4.93,2.81,2.89,.19),P(B,0,1.61,-4.826,2.48,2.54);for(let z of[-1.29,1.29])A(a,z,1.61,-4.804,.054,2.65,.08);A(h,0,2.95,-4.806,2.82,.15,.08),A(a,0,2.96,-4.749,1.95,.04,.04)}if(T%2)for(let B of[-1,1]){let z=B*2.68;if(s===2){U(l,z,3.31,-4.73,.027,1.57),U(l,z,2.47,-4.73,.28,.19,.09),U(p,z,1.68,-4.73,.28,1.49);for(let F of[1.09,2.22])U(a,z,F,-4.73,.292,.07);P(v,z,1.68,-4.44,.42,.42)}else if(s===0||s===6||s===7){U(h,z,.34,-4.74,.37,.68,.28),U(u,z,.93,-4.74,.28,.55,.38);for(let F of[.09,.67,1.21])U(a,z,F,-4.74,.402,.061);if(s===0||s===7)P(Zt({map:Oe[15],transparent:!0,alphaTest:.08}),z,1.88,-4.64,1.62,1.62);else for(let F=0;F<3;F++)for(let G=0;G<3-F;G++){let V=z+.22*(G-1+.5*F),Z=1.25+F*.25;U(c,V,Z+.065,-4.67,.014,.13),U(a,V,Z+.19,-4.67,.04,.12,.109)}}else if(s===1||s===3){for(let G of[.22,.42,2.44,2.6])U(G===.42||G===2.44?a:h,z,G,-4.81,.46,.14);for(let G of[-.42,.42])A(f,z+G,1.42,-4.71,.064,2,.1);let F=new Gt(new Ut({map:Oe[s===3?"gag0":10],transparent:!0}));pa.push(F.material),e.add(F),F.scale.setScalar(.89),F.position.set(z*un(E)-4.65*Ze(E),1.46,-z*Ze(E)-4.65*un(E)),ds.push(G=>{F.position.y=1.46+.2*Ze(G*2.4+z),F.material.rotation=.14*Ze(G*3+E)})}else if(s===4||s===5){A(f,z,1.85,-4.85,.27,3.83,.31);for(let F of[.39,.65,2.9,3.5])A(l,z,F,-4.76,.38,.14,.39);A(a,z,1.78,-4.674,.08,2.15,.04)}}if(s===2||s===8)for(let B=0;B<3;B++)A([p,c,p][B],0,.43+.22*B,-4.55,9.36,.045,.045);if(s===4||s===5){A(l,0,.43,-4.76,9.55,.43,.49),A(a,0,.59,-4.498,9.55,.035,.024);for(let B=0;B<7;B++){let z=new Gt(new Ut({map:Oe[s===4?3:5],transparent:!0}));pa.push(z.material),e.add(z),z.scale.setScalar(.44),ds.push(F=>{let G=(B*1.19+F*.94)%8.33-4.165;z.position.set(G*un(E)-4.67*Ze(E),.83+(s===4?io(0,Ze(G*3))**6*.75:0),-G*Ze(E)-4.67*un(E))})}}if(s===6||s===0)for(let B of[-3.74,3.74]){U(h,B,3.76,-4.59,.026,1.08);for(let z=0;z<3;z++)U(z===1?c:a,B,3.04-.12*z,-4.59,.22-.056*z,.13)}if(s===8)for(let B of[-3.95,-3.43,3.43,3.95]){A(p,B,2.16,-4.82,.057,3.26,.15);for(let z=0;z<7;z++)A(c,B,1+z*.39,-4.732,.08,.088,.04)}if(!I)for(let B of[-3.8,-1.72,1.72,3.8])A(l,B,4.26,-2.31,.35,.25,5.3),A(h,B,4.11,-2.31,.38,.09,5.3),A(a,B,4.05,-2.31,.108,.04,5.3)}let L=_n(64,64,T=>{let E=T.createRadialGradient(32,32,0,32,32,32);E.addColorStop(0,"#ffffff"),E.addColorStop(.18,"#ffffff80"),E.addColorStop(1,"#ffffff00"),T.fillStyle=E,T.fillRect(0,0,64,64)});Hu=[],delete Oe.area,delete Oe.mark,delete Oe.lane;for(let T=0;T<88;T++){let E=T<16,P=new Gt(new Ut({map:L,color:t,blending:It,transparent:!0,depthWrite:!1})),A=T*Lt/8,U=E?4.37*un(A):Math.random()*9-4.5,B=E?4.37*Ze(A):Math.random()*9-4.5;pa.push(P.material),e.add(P),P.position.set(U,0,B),P.scale.setScalar(E?.98:.02+Math.random()*.048),Hu.push(P)}for(let[T,E]of no){let P=Jr(E),A=new ut(P,T);e.add(A),xa.push(P);for(let U of E)U.dispose()}no.clear()}function wm(n){$s||($s=new Dc({canvas:document.querySelector("#world"),antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"}),$s.setPixelRatio(1)),r1(),fn=new Fs,fn.background=new He(n.data.base),wt=new qt(67,1,.025,65),wt.rotation.order="YXZ",Am();let e=new St;no=new Map,s1(n,e),fn.add(e),e.scale.set(n.room.w/5,1.83,n.room.h/5),fn.fog=new Po(new He(n.data.base).multiplyScalar(.47),8.4,38),ma=_n(64,64,t=>{let i=t.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"#000118ed"),i.addColorStop(1,"#00011800"),t.fillStyle=i,t.fillRect(0,0,64,64)});for(let t=0;t<2;t++)Oe["chord"+t]=_n(512,224,i=>Vf(i,t));Oe.fire=_n(64,64,t=>{let i=t.createRadialGradient(32,32,2,32,32,31);i.addColorStop(0,"#ffffff"),i.addColorStop(.34,"#ffff9e"),i.addColorStop(.48,"#ff4d13"),i.addColorStop(1,"#ea0a0000"),t.fillStyle=i,t.fillRect(0,0,64,64)}),Oe.ring=_n(128,128,t=>{t.strokeStyle="#fff",t.lineWidth=5,t.beginPath(),t.arc(64,64,56,0,2*Lt),t.stroke()}),pm(_n,Oe),vm(_n,Oe),em(n,{scene:fn,mat:Zt,maps:Oe,surface:xa,canvas:_n,machines:ds,shadows:ma}),dm(n,{scene:fn,mat:Zt,maps:Oe,surface:xa,canvas:_n,machines:ds,shadows:ma})}function r1(){if(fn){for(let n of hn.values())Rm(n);hn.clear(),Gc.clear();for(let n of[Mm,pa,xa]){for(let e of n)e.dispose();n.length=0}fn.clear()}}function Am(){if(!$s)return;let n=innerWidth/innerHeight,e=Qt(matchMedia("(pointer:coarse)").matches?920:1260,Math.round(innerHeight*Qt(1.6,devicePixelRatio)));$s.setSize(Math.round(e*n),e,!1),wt.aspect=n,wt.baseFov=wt.fov=io(59,Qt(98,66*Math.pow(1.62/n,.5))),wt.updateProjectionMatrix()}window.addEventListener("resize",Am);var o1=new k;function Em(n){return o1.set(n.x,n.y+1.63,n.z).project(wt)}function Vc(){return Math.atan(Math.tan(wt.fov*Lt/360)*wt.aspect)}function Rm(n){n.traverse(e=>{e.material?.dispose(),e.isSprite||e.geometry?.dispose()}),fn.remove(n)}function Vu(n,e){let t=new Gt(new Ut({map:e,transparent:!0,depthWrite:!1,alphaTest:.045}));return n.add(t),t}function to(n,e,t,i){let s=new ut(new Ct(1,1),new Ft({map:e,transparent:!0,opacity:i,depthWrite:!1,color:t}));return s.rotation.x=-Lt/2,n.add(s),s}function a1(n){return Gc.has(n)||Gc.set(n,_n(384,128,e=>{e.font="italic 92px Impactful",e.lineWidth=17,e.lineJoin="round",e.textAlign="center",e.strokeStyle="#130d24",e.strokeText(n,191,103,344),e.fillStyle=n.startsWith("\u2212")?"#fff2ca":"#ffdf39",e.fillText(n,191,103,344)})),Gc.get(n)}function l1(n){let{boss:e,data:t,time:i}=n,s=e.wind?e.label:e.reserve?"Miluim \u2022 Available on Teams":e.type==="gal"?"I report directly to myself":e.enraged?t.title:t.room,r=Pt(i*10);if(fa.last===r)return;fa.last=r;let o=fa.tex.image.getContext("2d");o.fillStyle=e.wind?"#a70923":"#090818",o.fillRect(0,0,2048,72),o.font="50px Display",o.textAlign="center",o.fillStyle=e.wind?"#fff6e5":t.color;for(let a=-(r*8%1024);a<2500;a+=1024)o.fillText("\u2726    "+t.id.toUpperCase()+"    /    "+s.toUpperCase()+"    \u2726",a,55,928);fa.tex.needsUpdate=!0}function c1(n){return _n(n?384:128,n?384:512,(e,t,i)=>{if(e.fillStyle="#ff1232a6",e.strokeStyle="#ffb288",e.lineWidth=n?9:7,n)e.beginPath(),e.arc(t/2,i/2,t*.476,0,2*Lt),e.fill(),e.stroke(),e.save(),e.translate(t/2,i/2),e.rotate(-.23),e.fillStyle="#fff4df",e.font="68px Impactful",e.textAlign="center",e.fillText("DENIED",0,29),e.strokeRect(-110,-55,220,106),e.restore();else{e.fillRect(0,0,t,i),e.strokeRect(3,2,t-6,i-4);for(let s=0;s<10;s++)e.beginPath(),e.moveTo(20,s*54),e.lineTo(64,s*54+25),e.lineTo(108,s*54),e.stroke()}})}function Xu(n){let{p:e,time:t,boss:i}=n,s=n.shake*(Math.random()-.5),r=n.result==="win",o=r?1.04-n.slow:0,a=(n.impact/.45)**2,l=Ze(Lt*n.rush/.235),c=(n.introTime||0)/.86,u=c*c*(3-2*c),h=wt.baseFov+u*9+l*7+a*3.6-n.focus*11.7+n.bolt*9+(n.gun?1.04:.34)*n.recoil;ga(wt.fov-h)>.015&&(wt.fov=h,wt.updateProjectionMatrix()),wt.position.set(e.x,e.y+.865-.075*Ze(Lt*n.land/.205)+Ze(n.bob*2)*.019*n.walk+s*.27-.082*a-.044*l-.036*Ze(Lt*n.stinger/.49),e.z),wt.rotation.set(e.pitch+n.recoil*(n.gun?.033:.012)+s*.23,-e.a,s*.43+n.roll+.114*a*n.thump,"YXZ"),u&&(wt.position.x-=1.55*u,wt.position.y+=4.48*u,wt.position.z+=5.12*u,wt.rotation.x-=.47*u,wt.rotation.y-=.15*u),wt.updateMatrixWorld(),l1(n);for(let _ of ds)_(t);Hu.forEach((_,L)=>{_.position.y=L<16?.25:(t*.26+L*.851)%3.8,_.material.opacity=(.62+Ze(L*7+t*(L<16?3:1.9))*.27)*(L<16?.36:.88)});for(let _ of n.traces)h1(n,_.x,_.y,_.z,_.color,_.bolt);n.traces.length=0;let f=new Set;function p(_,L,T,E,P={}){let A=hn.get(_);return A||(A=new St,hn.set(_,A),fn.add(A),A.s=Vu(A,Oe[L]),P.ground&&(A.sh=to(A,ma,Gu,.78)),P.ring&&(A.ring=to(A,Oe.ring,P.ring,.95))),f.add(_),A.position.set(_.x,0,_.z),A.s.position.y=T,A.s.scale.setScalar(E),A.s.material.map=Oe[L],A.s.material.rotation=P.rot||0,A.sh&&(A.sh.position.y=.007,A.sh.scale.set(E*.84,E*.52,1)),A.ring&&(A.ring.position.y=.014,A.ring.scale.setScalar(E*(1+.06*Ze(t*6)))),A.s.material.color.set(P.color||Gu),A.s.material.opacity=P.alpha??1,A}function x(_,L,T){let E=hn.get(_);if(!E){E=new St,fn.add(E),hn.set(_,E);let P=_.r?"mark":"lane";if(Oe[P]||(Oe[P]=c1(_.r)),E.base=to(E,Oe[P],Gu,.85),E.base.scale.set(_.r?_.r*2:_.w,_.r?_.r*2:_.d,1),_.r){if(E.flash=to(E,Oe.ring,16771728,.9),_.id!=="stamp"&&(Oe.area||(Oe.area=_n(256,256,A=>{A.fillStyle="#ff1739b0",A.strokeStyle="#ffa987",A.lineWidth=8,A.beginPath(),A.arc(128,128,123,0,2*Lt),A.fill(),A.stroke()})),E.base.material.map=Oe.area),_.id==="stamp"){E.plunger=[];for(let[A,U,B,z,F]of[[1.37,1.37,.12,.18,3476e3],[1.38,1.37,.26,.11,16762198],[1.37,.86,.51,.44,12324900],[.84,.32,.86,.26,16529456],[.31,.35,1.21,.67,9703470],[.46,.59,1.6,.32,14821411],[.6,.4,1.86,.22,16207679],[.41,.24,1.99,.08,16561744]]){let G=new ut(new Rt(U,A,z,20),new Ft({color:F}));G.userData.height=B,E.add(G),E.plunger.push(G)}}}else E.rotation.y=-_.a;E.position.set(_.x,.034+(_.y||0),_.z),_m(E,_,Oe)}if(f.add(_),ym(n,E,_,L,T),E.plunger){let P=Math.hypot(_.x-n.p.x,_.z-n.p.z);for(let A of E.plunger)A.position.y=A.userData.height+(T?(1-L)**2*13:L**1.8*64),A.visible=P>1.56&&A.position.y<4.2}E.base.material.opacity=T?L:.77+.21*Ze(t*23),T&&(E.base.position.y=(1-L)*.27,E.base.material.blending=It),E.flash&&(E.flash.scale.setScalar(_.r*(T?3.8-L:2.24)),E.flash.position.y=T?.15:.39,E.flash.material.opacity=T?L:.59+.27*Ze(12*t))}for(let _ of n.room.blocks)if(_.drop){let L=t-_.at,T=p(_,_.loot,.52+.075*Ze(L*4.7)+.51*Ze(Lt*Qt(1,L*2)),.62,{rot:.11*Ze(L*3),ground:!0,ring:_.loot?5701631:16736330});T.s.renderOrder=3}for(let _ of n.zones)x(_,i.wind/i.delay,!1);let y=2.04,d=1-(i.wind/i.delay||0),m=i.type,S=i.anim>0?Qt(5,2+Pt((.69-i.anim)*6.1)):i.wind>0?Pt(d*2.88):0;if(i.type==="gal"?(i.change?(m="callgal",S=(i.change>.49?i.reserve:!i.reserve)?[7,6,5,4,3,2,1,0][Qt(7,Pt((1.26-i.change)*5.18)+(i.change<=.49?1:0))]:i.change>.49?i.change>1.04?0:i.change>.73?1:i.change>.61?2:3:i.change>.355?4:i.change>.225?5:i.change>.116?6:7):i.reserve?(m="reserve",S=i.muzzle?3:i.wind?d>.44?2:1:i.recover>.28?2:i.recover?1:0):i.move==="stamp"||!i.move?(m="stampgal",S=i.wind?d<.18?0:d<.34?1:d<.51?2:d<.923?3:4:i.anim>.599?5:i.anim>.382?6:i.anim?7:0,S===3&&(y*=1.14)):S=i.wind?d>.6?2:1:i.anim?i.anim>.41?3:4:0,i.change&&(y*=1+.12*Math.exp(-((i.change-.49)**2)/.008))):i.type==="daniel"?(m="band",S=Gf(i,d),S>=4&&(y*=1.12),y+=i.pulse*.18):i.type==="elad"?(m="fling",i.wind?S=d<.16?0:d<.44?1:d<.89?2:3:i.release?S=i.release>.17?4:i.release>.079?5:6:i.recover>.58?S=3:S=i.recover||n.shots.some(_=>_.disc)?7:0):zc.includes(i.type)&&(m="act-"+i.type,S=mm(i,d)),i.flight&&!r)m="run-"+i.type+(i.reserve?6:2)+(i.dir<0?"L":"");else if(!i.wind&&!i.recover&&!i.change&&i.speed>.4){let _=i.type==="gal"?Pt(i.stride*7)%4+(i.reserve?4:0):Pt(i.stride*8)%8;m="run-"+i.type+_+(i.dir<0?"L":"")}else m+=S;i.wind>0&&(y*=1+.064*d);let I=gm(i,d,t,S),M=i.flinch>0&&!i.wind&&!i.change&&!i.rush&&!i.muzzle&&!i.strike&&!i.release&&!i.pulse&&!(i.type==="daniel"&&i.recover);if(r||M){let _=["gal","reserve","elad","daniel","michael","sean","yehuda","tal","yaron","yariv"].indexOf(i.reserve?"reserve":i.type),L=r?o<.09?0:o<.23?1:o<.545?2:3:i.flinch>.126?1:0;m="recoil"+"ABCDE"[Pt(_/2)]+(_%2*4+L),y=1.91*(r?1+.068*Ze(Qt(1,o*3.5)*Lt)-.13*o:1)}let R=r?.61*io(0,Ze(Qt(1,o/.545)*Lt))+.073*io(0,Ze((o-.545)*17))*(o>.545?1:0):I.up,v=p(i,m,y*.478+R,y,{ground:!0,ring:i.enraged?16723798:16760146,rot:r?.125*Ze(o*11)*i.turn:I.tilt,alpha:1});if(v.position.y=i.y,i.flight){let _=li(n.room,i.x,i.z,0,i.y)-i.y;v.sh.position.y=_+.02,v.ring.position.y=_+.025,v.s.material.rotation=.18*Ze(Lt*2*i.flight.t)}else v.sh.position.y=.018,v.ring.position.y=.021;let g=i.hit/.089;if(v.s.material.color.setRGB(1+g*1.98,1-g*.21,1-g*.31),r||(v.s.scale.y*=1+I.scale,v.s.scale.x*=1-I.scale*.59),v.ring.material.color.setHex(i.exposed?4653047:i.wind?16201767:i.enraged?16723798:16760146),i.wind&&v.ring.scale.setScalar(y*(1.44-.59*d)),!r&&i.echo)for(let _ of i.echo){let L=1-(t-_.at)/.165;if(L<=0)continue;let T=p(_,m,v.s.position.y,y*(.86+L*.12),{alpha:L*.34,color:16742208});T.s.renderOrder=0}if(v.s.renderOrder=1,i.rush&&!r&&v.s.scale.multiplyScalar(1.05),r&&(v.ring.visible=!1),i.change&&!r?(v.wipe||(v.wipe=to(v,Oe.ring,16768359,.92),v.wipe.scale.setScalar(1.85)),v.wipe.visible=i.change<.87,v.wipe.position.y=(.87-i.change)*2.32,v.wipe.material.opacity=Qt(1,i.change*4)):v.wipe&&(v.wipe.visible=!1),Sm(n,v,d,Oe),i.reserve&&(i.wind||i.muzzle)&&!n.result){v.sight||(v.sight=new ut(new dt(.014,.014,1),new Ft({color:16725296,transparent:!0,depthWrite:!1})),v.add(v.sight),v.flash=Vu(v,Oe.fire),v.flash.renderOrder=3);let _=-.54*un(i.aim)+.17*Ze(i.aim),L=-.54*Ze(i.aim)-.17*un(i.aim),T=i.target.x-i.x-_,E=i.target.z-i.z-L,P=v.sight;P.visible=!!i.wind&&d>.44,P.position.set(_+T*.44,1,L+E*.44),P.scale.z=.88*Math.hypot(T,E),P.rotation.y=Math.atan2(T,E),P.material.opacity=.4+.25*Ze(t*32)+.26*d,v.flash.visible=!0,v.flash.position.set(_,1.04,L),v.flash.scale.setScalar(i.muzzle?.57:.16+.085*d)}else v.sight&&(v.sight.visible=v.flash.visible=!1);for(let _ of n.shots){if(_.wave){let P=p(_,_.icon,_.y+.055*Ze(t*12),1.44,{rot:.125*Ze(_.age*8),ground:!0});P.s.scale.y*=.46,P.s.renderOrder=3;continue}if(_.disc||_.tracer){let P=hn.get(_);P||(P=um(_,Oe,ma),fn.add(P),hn.set(_,P)),f.add(_),P.sync(_);continue}let L=_.ball||_.hatch||_.back,T=_.ball?.34:_.hatch?.52:_.icon===11?.65:_.gold?.37:.5,E=p(_,_.icon,_.y+(L?0:.078*Ze(_.age*8)),T,{rot:_.icon===5?_.age*8:Ze(t*7)*.23,ground:!0,ring:L?3538938:16719936});if(_.ball||_.gold||_.hatch||_.swing){E.streak||(E.streak=new ut(new Bs(.091,1,7).rotateX(-Lt/2),new Ft({color:_.ball?16725076:_.gold?16764465:5570549,blending:It,transparent:!0,opacity:.73,depthWrite:!1})),E.add(E.streak));let P=E.streak;P.scale.z=Qt(_.ball?.96:.65,_.age*6);let A=Math.atan2(_.vx,_.vz);P.rotation.y=A,P.position.set(-Ze(A)*P.scale.z*.5,_.y,-un(A)*P.scale.z*.5)}E.s.renderOrder=3,E.glow||(E.glow=Vu(E,Oe.fire),E.glow.scale.setScalar(.68),E.glow.material.opacity=.78,E.glow.renderOrder=2),E.glow.position.y=E.s.position.y,L&&(E.glow.material.color.setHex(2555903),E.glow.scale.setScalar(T*2.17))}for(let _ of n.fx){let L=_.ttl/_.life,T=Qt(1,L*2);if(_.impact)x(_,L,!0);else if(_.star){let E=p(_,"spark",_.y,_.size*(.4+Ze(Lt*L)),{alpha:T,rot:L*.56,color:_.crit?16763986:16774337});E.s.renderOrder=4}else if(_.shock){let E=hn.get(_);if(!E){E=new St;for(let P=0;P<2;P++){let A=to(E,Oe.ring,P?16760373:16773090,1);A.material.blending=It}fn.add(E),hn.set(_,E),E.position.set(_.x,0,_.z)}for(let[P,A]of E.children.entries())A.position.y=.12+.38*L*(1+P),A.scale.setScalar((1-.8*L**2)*(P?4.65:5.21)),A.material.opacity=T;f.add(_)}else if(_.chip){let E=hn.get(_);if(!E){let P=new dt(.155,.19,.12);for(let A=0;A<P.attributes.uv.count;A++){let U=P.attributes.uv;U.setXY(A,U.getX(A)*.29+ga(_.vx%1)*.67,U.getY(A)*.3+ga(_.vy%1)*.7)}E=new ut(P,new Ft({map:Oe["case"+n.level]})),fn.add(E),hn.set(_,E)}f.add(_),E.position.set(_.x,_.y,_.z),E.scale.setScalar(T),E.rotation.set(L*13,_.vy*6,L*9)}else if(_.word){let E=p(_,"ring",_.y,_.size,{alpha:T,rot:.12});E.s.material.map=a1(_.word),E.s.scale.y*=.34,E.s.renderOrder=4}else if(_.line){let E=hn.get(_);if(!E){E=new St,fn.add(E),hn.set(_,E);let P=new ut(new dt(_.width,_.width,_.len),new Ft({color:_.color,transparent:!0,depthWrite:!1}));E.add(P),E.position.copy(_.pos),E.lookAt(_.target)}E.children[0].material.opacity=T,E.children[0].scale.x=E.children[0].scale.y=.3+L*.7,f.add(_)}else p(_,_.icon??"fire",_.y,_.size*(.55+.45*L),{color:_.color,alpha:T,rot:_.ttl*9})}for(let[_,L]of hn)f.has(_)||(Rm(L),hn.delete(_));$s.render(fn,wt),u||cm($s,n,wt.aspect)}var ga=Math.abs;function h1(n,e,t,i,s,r=!1){let o=r?.135:n.gun?.079:.058,a=r?.061:n.gun?.019:.013,{p:l}=n,c=new k(l.x+Ze(l.a)*.44+un(l.a)*.064,l.y+.77+l.pitch*.43,l.z-un(l.a)*.44+Ze(l.a)*.064),u=new k(e,t,i);n.fx.push({line:!0,width:a,target:u,pos:c.clone().lerp(u,.5),len:c.distanceTo(u),color:s,ttl:o,life:o})}var we=n=>document.getElementById(n),{min:_a,max:oo,sin:ew,cos:tw,round:$u,floor:Cm,PI:nw}=Math,qu=we("menu"),Ri=we("hud"),ms=we("content"),ro=we("world"),si="home",ot,Pn=!1,kn=0,Qs=!1,gs=null,ri=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0;ri&&Ri.classList.add("touch");var ju=n=>n[0].toUpperCase()+n.slice(1),Yu=new Map,yn,Ci=!1,ya,Hc=0,va={},Jc=(n,e)=>{if(Yu.has(n))return Yu.get(n);try{return JSON.parse(localStorage.getItem("ase-"+n))??e}catch{return e}};function Xc(n,e){Yu.set(n,e);try{localStorage.setItem("ase-"+n,JSON.stringify(e))}catch{}}var er=Jc("duels",{}),js=Jc("round",0),Xi=Jc("sensitivity",1);Ci=Jc("mute",!1);function Kc(n){return'<img class="figure" src="gifs/'+n+'.gif" alt="'+ju(n)+'">'}function In(n,e,t="btn"){return'<button class="'+t+'" data-cmd="'+e+'">'+n+"</button>"}function Qu(n){return'<div class="kicker">'+n+"</div>"}function Im(){we("audio").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9Z"/><path d="'+(Ci?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>',we("audio").title=Ci?"Unmute":"Mute"}Im();var Pm=new Map;async function u1(n){for(let e=0;e<3;e++)try{let t=await fetch("assets/"+n+".mp3",{cache:e?"reload":"default"});if(!t.ok)throw new Error("Audio response "+t.status);va[n]=await yn.decodeAudioData(await t.arrayBuffer());return}catch{e<2&&await new Promise(t=>setTimeout(t,450*(e+1)))}}function ef(){if(!yn){try{yn=new AudioContext}catch{return}for(let n of["pew","standup","jesse","overage","upgrade","toast","crash","blam","rack","orbit","royal","riff","kit","crashkit","paddle","hen","perfect","bottle"])Pm.set(n,u1(n))}yn.state!=="running"&&yn.resume().catch(()=>{})}function _t(n,e,t,i="triangle",s=.12){if(!yn||Ci)return;let r=yn.createOscillator(),o=yn.createGain(),a=yn.currentTime;r.type=i,r.frequency.value=n,r.frequency.exponentialRampToValueAtTime(e,a+t),o.gain.value=s,o.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(o).connect(yn.destination),r.start(a),r.stop(a+t+.01)}function zn(n,e=.65,t=1,i=!1){if(!yn||Ci)return;if(n==="hop"){_t(106,410,.2,"triangle",.27),_t(69,42,.1,"sine",.28);return}if(n==="land"){_t(118,34,.19,"sine",e),_t(309,46,.086,"triangle",e*.53);return}if(n==="launch"){_t(99,780,.47,"triangle",.29),_t(295,1260,.37,"sine",.126);return}if(n==="call"){_t(720,1230,.22,"sine",.19),_t(1080,1845,.29,"sine",.13);return}if(n==="clink"){_t(1950*t,635*t,.073,"sine",e*.57),_t(611*t,96,.052,"triangle",e*.44);return}if(n==="scan"){_t(1250,1350,.104,"square",e*.25),_t(2540,2090,.15,"sine",e*.34);return}if(n==="ping"&&(_t(984*t,618*t,.077,"sine",e*.37),_t(1230*t,985*t,.035,"triangle",e*.24),n="paddle"),n==="chirp"&&(n="hen"),n==="parry"&&(_t(85,41,.33,"sine",.42),n="perfect",e=.87),n==="warn")return _t(338*t,190*t,.34,"triangle",.21);if(n==="dash"){_t(130,990,.18,"sine",.22),_t(190,53,.16,"triangle",.28);return}if(n==="pew"&&e>=.3&&(_t(176,39,.137,"sine",.33),_t(720,110,.06,"triangle",.17)),n==="toast"&&e===.7&&t<1.2&&(_t(115,31,.255,"sine",.46),_t(268,52,.124,"triangle",.29)),n==="hurt")return _t(115,42,.27,"sawtooth",.18);if(!va[n])return;let s=yn.createBufferSource(),r=yn.createGain();return s.buffer=va[n],s.loop=i,s.playbackRate.value=t,r.gain.value=e,s.connect(r).connect(yn.destination),s.start(),s}function $c(){ya&&(ya.stop(),ya=null)}function qc(n){if(Hc===n&&ya||($c(),Hc=n,Ci||!yn||!Pn))return;let e=n?"overage":"standup";va[e]?ya=zn(e,ot?.data.id==="daniel"?.073:n?.178:.205,1,!0):Pm.get(e)?.then(()=>{Pn&&Hc===n&&va[e]&&qc(n)})}we("audio").onclick=()=>{ef(),Ci=!Ci,Xc("mute",Ci),Im(),Ci?$c():(_t(350,770,.16),qc(Hc))};we("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};document.fullscreenEnabled||(we("full").hidden=!0);for(let n=0;n<38;n++){let e=document.createElement("i");e.style.cssText="left:"+(17+Math.random()*83)+"%;animation-duration:"+(3+Math.random()*6)+"s;animation-delay:-"+Math.random()*9+"s",we("sparks").append(e)}function _s(n,e,t,i){si=n,Pn=!1,gs=null,$c(),rf(),document.pointerLockElement&&document.exitPointerLock(),qu.hidden=!1,Ri.hidden=!0,qu.className=n,ms.innerHTML=e,we("foot").textContent=t||"ASE  /  TEL AVIV",we("stamp").textContent=i||"BOSS RUSH",ms.getAnimations().forEach(s=>{s.cancel(),s.play()})}var nr=n=>String(n+1).padStart(2,"0"),nn=(n,e="home")=>In(n,e,"link"),tr=n=>n.toFixed(1)+"s",Lm=n=>'<a class="link" download="ASE-'+n+'.gif" href="clips/'+n+'.gif">Save GIF</a>',Yc=()=>ai.filter(n=>er[n]).length;function tf(){let n=js>0&&js<9;_s("home",'<section class="hero"><h1>OUT OF<b>OFFICE</b></h1><div class="ribbon">BOSS RUSH</div><p>Take down all nine coworkers.<br>One boss per arena.</p>'+In(n?"Continue \u2022 "+nr(js):js===9?"Play again":"Start game",n?"continue":"start")+In("Level select","choose","btn levels")+'<div class="actions">'+(n?nn("Restart","start"):"")+nn("Office Cam","reels")+"</div></section>","ASE   /   TEL AVIV",Yc()?Yc()+" / 9   DEFEATED":"SOLO   //   01 \u2013 09")}function Dm(){let e=si==="pause"?nn("\u2039 Resume","resume"):nn("\u2039 Menu");_s("choose",'<section class="pick"><div class="hline"><h2>Level <span>select</span></h2>'+e+'</div><div class="rivals">'+Ms.map((t,i)=>{let s=er[t.id];return'<button class="rival" data-cmd="duel-'+i+'" aria-label="Level '+nr(i)+" \xB7 "+ju(t.id)+" \xB7 "+t.room+(s?" \xB7 Best "+tr(s):"")+'" style="--color:'+t.color+";--arena:url(assets/level-"+t.id+'.webp)"><small>'+nr(i)+"</small>"+(s?"<strong>\u2713 "+tr(s)+"</strong>":"")+Kc(t.id)+"<div><h3>"+t.id+"</h3><p>"+t.room+"</p></div></button>"}).join("")+"</div></section>",ri?"Campaign progress stays saved":"1 \u2013 9  /  Choose a level   \u2022   Campaign progress stays saved",Yc()+" of 9 beaten")}function nf(){return'<div class="film"><canvas width="960" height="416" id="reel"></canvas><i id="progress"></i><p id="caption"></p></div>'}function sf(n){gs={h:n,hit:n==="elad"?3.2:2.58,time:0,ctx:we("reel").getContext("2d"),frame:-1},Nm(0)}function Nm(n){let e=gs,t=e.time+=n;if(e.pet&&(e.pet=oo(0,e.pet-n)),t>e.hit+3.13&&(e.time=t=0,e.impact=!1),Cm(t*16)!==e.frame){if(e.frame=Cm(t*16),t>=e.hit&&!e.impact&&(e.impact=!0,e.h!=="daniel"&&zn(e.h==="jesse"?"jesse":e.h==="gal"?"royal":e.h==="michael"?"blam":"rack",.43,1.13)),e.impact&&!e.effect&&(e.effect=!0,e.h==="sean"&&zn("hen",.45,1.17),e.h==="tal"&&zn("bottle",.88,1),e.h==="yaron"&&zn("ping",.48,1),e.h==="yehuda"&&zn("scan",.29)),e.impact||(e.effect=!1),e.h==="daniel"){let s=[.5,1.5,2.25,2.58,2.98,3.38,3.58,3.78,4.38,4.58,4.78].findLastIndex(r=>t>=r);s>=0&&s!==e.note&&zn(s<3?"riff":s===7||s===10?"crashkit":"kit",.65,[1,.86,1.12,1,.9,1.1,1.2,1,.97,1.13,1][s]),e.note=s}e.h==="gal"&&t<e.hit+.57&&(e.rang=!1),e.h==="gal"&&t>=e.hit+.57&&!e.rang&&(e.rang=!0,zn("call")),Tm(e.ctx,e.h,t,e.pet),we("caption").textContent="\u201C"+sr[e.h][e.impact?2:1]+"\u201D",we("progress").style.transform="scaleX("+t/(e.hit+3.13)+")"}}function Zu(n){let e=Yi[(n+Yi.length)%Yi.length];_s("gallery",'<section class="cinema"><div class="hline"><h2>'+e+" <span>/ Office Cam</span></h2>"+nn("\u2039 Menu")+"</div>"+nf()+'<div class="row">'+nn("\u2039 Prev","prev")+Lm(e)+(e==="jesse"?In("Pet Jesse","pet"):In("Fight "+e,"duel-"+ai.indexOf(e)))+nn("Next \u203A","next")+"</div></section>","OFFICE CAM   /   "+sr[e][4],nr(Yi.indexOf(e))+" / 10"),sf(e)}function Um(){return'<div class="keys">'+(ri?"<b>Drag Fire</b> to aim and shoot &nbsp; <b>Stick</b> move &nbsp; <b>Jump</b> vault":"<b>Mouse</b> aim &nbsp; <b>Click / F</b> fire &nbsp; <b>Space</b> jump &nbsp; <b>WASD</b> move &nbsp; <b>Shift</b> dash")+'</div><p class="fine">'+(ri?"Swipe to look":"\u2190 \u2192 turn")+" &nbsp; / &nbsp; "+(ri?"Swap for shotgun &nbsp; / &nbsp; Shield when full":"E swap gun &nbsp; / &nbsp; Q shield when full")+"</p>"}function so(n,e=!1){kn=n,Qs=e;let t=Ms[kn];_s("intro",'<section class="brief"><div class="reelwrap">'+nf()+'</div><div class="info">'+Qu("Level "+nr(kn)+" / 09  \u2022  "+t.room)+"<h2>"+t.id+"</h2><h3>"+t.title+'</h3><p class="tip">'+t.tip+'</p><div class="row">'+In("Fight "+t.id,"go")+nn("Back",Qs?"choose":"home")+'</div></div><div class="instructions">'+Um()+"</div></section>","Jump over shots. Land an airborne hit for 50% more damage.",er[t.id]?"Best   "+tr(er[t.id]):""),sf(t.id)}function f1(n){let e=ot.data,t=e.id,i=ot.endTime,s=er[t];n&&((!s||s>i)&&(er[t]=i,Xc("duels",er)),Qs||(js=kn+1,Xc("round",js))),zn(n?"upgrade":"crash",.75);let r=kn<8?In("Next \u2022 "+ju(ai[kn+1]),"nextboss"):Qs?In("Level select","choose"):In("Meet Jesse","review");_s(n?"victory":"loss",'<section class="result"><div class="spot">'+Kc(t)+"</div><div>"+Qu("Level "+nr(kn)+" / 09   \u2022   "+e.room)+"<h2>"+t+(n?" <span>KO!</span>":" wins")+'</h2><p class="quip">'+(n?e.ko:e.loss)+'</p><p class="fine">'+(n?(s&&s>i?"Personal best   /   ":"")+tr(i)+"   \u2022   "+ot.hp+" HP left   \u2022   "+ot.parries+" counters   \u2022   "+ot.bestStreak+" hit streak":e.tip)+'</p><div class="row">'+(n?r:In("Retry","retry"))+nn(n?"Rematch":"See intro",n?"retry":"intro")+(n&&Qs&&kn===8?"":nn("Level select","choose"))+nn("Menu")+"</div></div></section>",n?"Rival defeated":"Move sideways to dodge",Yc()+" / 9   DEFEATED")}function d1(){_s("review",'<section class="cinema"><div class="hline"><h2>9 bosses <span>down!</span></h2>'+In("Pet Jesse","pet")+"</div>"+nf()+'<div class="row">'+nn("Main menu")+nn("Fight again","start")+Lm("jesse")+"</div></section>","Jesse   /   Canine Resources","Campaign complete"),sf("jesse"),zn("jesse",.83)}function Sa(){!Pn||ot.result||_s("pause",'<div class="paused">'+Qu("Round paused  /  "+ot.data.room)+"<h2>Beat <span>"+ot.data.id+'</span></h2><p class="tip">'+ot.data.tip+"</p>"+Um()+'<div class="row">'+In("Resume","resume")+nn("Sensitivity "+$u(Xi*100)+"%","sensitivity")+nn("Retry","retry")+nn("Level select","choose")+nn("Menu")+"</div></div>","Blue pads launch you. Gold pickups double damage for 6 seconds.")}function Ju(n=!1){if(!n)try{ot=new Ua(kn,{play:zn,song:qc,finish:f1}),si==="intro"&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(ot.introTime=.86),wm(ot),Xu(ot)}catch(e){console.error(e),_s("error",'<div><h2>Renderer offline</h2><p class="tip">Enable WebGL 2 in your browser and reload the page.</p>'+In("Menu","home")+"</div>");return}if(!ri&&ro.requestPointerLock)try{ro.requestPointerLock()?.catch(()=>{})}catch{}if(gs=null,qu.hidden=!0,Ri.hidden=!1,si="game",Pn=!0,!n){let e=ot.data;we("reveal").innerHTML=Kc(e.id)+"<div><b>"+e.id+' &nbsp; / &nbsp; PHASE 2</b><h3 id="joke">'+e.enrage+'</h3><p id="punchline">'+e.line+"</p></div>"}we("stage").innerHTML="Level "+nr(kn)+" / 09<span>"+ot.data.room+"</span>",n||(we("lastHP").style.transition="none",ps(we("lastHP"),1)),qc(+ot.boss.enraged),Bm(),Ku=performance.now()}function Wc(n){if(!n)return;ef(),_t(275,640,.092,"square",.037);let[e,t]=n.split("-");switch(e){case"start":so(0);break;case"continue":so(js);break;case"choose":Dm();break;case"reels":Zu(0);break;case"next":case"prev":Zu(Yi.indexOf(gs.h)+(e==="next"?1:-1));break;case"pet":gs&&(gs.pet=1),zn("jesse",.9),we("foot").textContent="JESSE APPROVES   /   +1 GOOD HUMAN";break;case"duel":so(+t,!0);break;case"nextboss":so(kn+1,Qs);break;case"intro":so(kn,Qs);break;case"review":d1();break;case"go":case"retry":Ju();break;case"resume":Ju(!0);break;case"sensitivity":{let i=[.7,1,1.35,1.7];Xi=i[(i.indexOf(Xi)+1)%i.length],Xc("sensitivity",Xi),en(ms.querySelector("[data-cmd=sensitivity]"),"Sensitivity "+$u(Xi*100)+"%");break}default:tf()}}ms.addEventListener("click",n=>Wc(n.target.closest("[data-cmd]")?.dataset.cmd));var Cn={},tn={x:0,y:0,mx:0,my:0,turn:0,fire:!1,doDash:!1},ao=!1,xs=null,ir=null,jc=0,Qc=0;function rf(){Object.keys(Cn).forEach(n=>delete Cn[n]),ao=!1,xs=ir=null,jc=Qc=0,tn.mx=tn.my=0,tn.doDash=tn.doJump=!1,we("stick").firstChild.style.transform=""}function p1(){si="intermission",Pn=!1,$c(),rf(),document.pointerLockElement&&document.exitPointerLock(),we("advance").focus({preventScroll:!0})}function Fm(){si!=="intermission"||!ot.cutIn||(rf(),ot.continueFight(),ef(),_t(275,640,.092,"square",.037),Ju(!0))}we("advance").onclick=Fm;we("pause").onclick=Sa;document.addEventListener("keydown",n=>{if(n.code==="KeyV"&&!n.repeat){we("audio").click();return}if(si==="intermission"){["Enter","NumpadEnter","Space","Tab"].includes(n.code)&&n.preventDefault(),!n.repeat&&(n.code==="Enter"||n.code==="NumpadEnter")&&Fm();return}if(!Pn){if(n.repeat)return;if(si==="choose"){if(/^[1-9]$/.test(n.key)){Wc("duel-"+(Number(n.key)-1));return}let e={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3}[n.code];if(e){n.preventDefault();let t=[...ms.querySelectorAll(".rival")],i=t.indexOf(document.activeElement);t[i<0?0:(i+e+9)%9].focus();return}}n.code==="Escape"?si==="pause"||si==="choose"&&ms.querySelector("[data-cmd=resume]")?Wc("resume"):tf():si==="gallery"&&["ArrowLeft","ArrowRight"].includes(n.code)?Wc(n.code==="ArrowLeft"?"prev":"next"):n.code==="Enter"&&n.target.tagName!=="BUTTON"&&ms.querySelector(".btn,.rival")?.click();return}if(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),!n.repeat)switch(Cn[n.code]=!0,n.code){case"Escape":case"KeyP":Sa();break;case"ShiftLeft":case"ShiftRight":tn.doDash=!0;break;case"Space":case"KeyJ":tn.doJump=!0;break;case"KeyF":ot.trigger();break;case"KeyQ":ot.ability();break;case"KeyE":ot.swap();break;case"KeyR":ot.refill();break;case"Digit1":case"Digit2":ot.gun!==Number(n.key)-1&&ot.swap();break}});document.addEventListener("keyup",n=>delete Cn[n.code]);document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Pn&&!ri&&Sa()});document.addEventListener("visibilitychange",()=>{document.hidden&&Sa()});window.addEventListener("blur",()=>Sa());"serviceWorker"in navigator&&!location.hostname.startsWith("127.0.0.1")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});ro.oncontextmenu=n=>n.preventDefault();ro.onpointerdown=n=>{if(Pn)if(n.pointerType==="mouse"){if(n.button===2&&ot.swap(),n.button===0&&(ao=!0,ot.trigger()),!document.pointerLockElement)try{ro.requestPointerLock?.()?.catch(()=>{})}catch{}}else n.clientX<innerWidth*.42&&xs==null?(xs=n.pointerId,of(n)):ir=n.pointerId,ro.setPointerCapture(n.pointerId)};var Zc={};function of(n){let e=we("stick").getBoundingClientRect(),t=n.clientX-e.left-e.width/2,i=n.clientY-e.top-e.height/2,s=oo(1,Math.hypot(t,i)/(.38*e.width));jc=t/s/(.38*e.width),Qc=-i/s/(.38*e.width),we("stick").firstChild.style.transform="translate("+t/s+"px,"+i/s+"px)"}document.addEventListener("pointerdown",n=>{Zc[n.pointerId]=[n.clientX,n.clientY]},{capture:!0});document.addEventListener("pointermove",n=>{if(Pn){if(n.pointerType==="mouse")(document.pointerLockElement||ao)&&(tn.mx+=n.movementX*.00238*Xi,tn.my+=n.movementY*.00165*Xi);else if(xs===n.pointerId)of(n);else if(ir===n.pointerId){let e=Zc[n.pointerId];if(!e)return;tn.mx+=(n.clientX-e[0])*3.6*Xi/oo(innerWidth,innerHeight*.71),tn.my+=(n.clientY-e[1])*1.18*Xi/innerHeight,Zc[n.pointerId]=[n.clientX,n.clientY]}}});function Om(n){delete Zc[n.pointerId],(n.pointerType==="mouse"||n.target===we("blast"))&&(ao=!1),xs===n.pointerId&&(xs=null,jc=Qc=0,we("stick").firstChild.style.transform=""),ir===n.pointerId&&(ir=null)}document.addEventListener("pointerup",Om);document.addEventListener("pointercancel",Om);we("stick").onpointerdown=n=>{xs=n.pointerId,n.target.setPointerCapture(xs),of(n)};we("blast").onpointerdown=n=>{ir==null&&n.pointerType!=="mouse"&&(ir=n.pointerId),n.target.setPointerCapture(n.pointerId),ao=!0,ot.trigger()};we("jump").onpointerdown=()=>tn.doJump=!0;we("dash").onpointerdown=()=>tn.doDash=!0;we("power").onpointerdown=()=>ot.ability();we("swap").onpointerdown=()=>ot.swap();function en(n,e){n.textContent!==e&&(n.textContent=e)}var eh=n=>we(n).querySelector(".meter i"),m1=eh("vitals"),g1=eh("boss"),x1=eh("skill"),_1=eh("gun"),ps=(n,e)=>n.style.transform="scaleX("+e+")";function Bm(){let n=ot,e=n.boss,t=n.data,i=n.cutIn;we("rage").hidden===i&&(we("rage").hidden=!i,Ri.classList.toggle("intermission",i),i&&p1()),e.type==="gal"&&en(we("stage").firstElementChild,"Week "+e.week+"  /  "+(e.reserve?"On base":"In office"));let s=Math.ceil(100*e.hp/e.max),r=e.wind>0,o=n.zones.some(x=>hh(x,n.p));en(we("bossName"),t.id+(t.id==="gal"?"  \u2022  "+(e.reserve?"MILUIM":"OFFICE"):"")+"   /   "+s+"%"),ed(n,we("cracks"),we("denied")),Qf(n,we("sprint")),jf(n,we("radar"),Vc()),n.time>.025&&(we("lastHP").style.transition=""),ps(we("lastHP"),e.hp/e.max);let a=n.boost>0;Ri.classList.toggle("approach",!!n.introTime),Ri.classList.toggle("boosted",a),Ri.classList.toggle("knockout",n.result==="win"),Ri.classList.toggle("focus",n.focus>0),Ri.classList.toggle("critical",!!n.crit),Ri.classList.toggle("chargedShot",n.streak%8===7),we("runner").classList.toggle("empty",!!n.dash),ps(we("runner").querySelector("i"),1-n.dash/1.12),en(we("dashStatus"),n.dash?"Dash "+tr(n.dash):ri?"Dash ready":"Shift  /  Dash"),en(we("altitude"),n.result?"":n.high?"2\xD7 DAMAGE   /   "+tr(n.high):n.p.grounded?n.p.y>1?"HIGH GROUND":"":"AIRBORNE   /   +50%"),en(we("chain"),!n.result&&n.streak>=3?n.streak%8===7?"POWER SHOT READY":n.streak+"\xD7   HIT STREAK":""),we("chain").style.opacity=_a(1,n.streakTime*4),we("chain").style.transform="skew(-8deg) scale("+(1+e.hit*.85)+")",ps(g1,e.hp/e.max),ps(m1,n.hp/100),ps(x1,n.charge/10),ps(_1,n.ammo/n.cap),we("boss").classList.toggle("mad",e.enraged),we("hit").hidden=!n.hit,we("target").style.transform="translate(-50%,-50%) scale("+(1+n.recoil*(n.gun?.81:.31))+")";let l=Ia(n)||La(n);we("target").style.color=l?"#70fff6":n.onTarget()?"#ffdf42":"#fff";let c=we("warning");if(c.hidden=!r,r){en(c.firstChild,e.label),c.dataset.caller!==(e.delegate||"")&&(c.dataset.caller=e.delegate||"",c.querySelector("img")?.remove(),e.delegate&&c.insertAdjacentHTML("beforeend",Kc(e.delegate)));let x=n.zones.length?o?e.move==="cross"?"Dodge diagonally":"Move sideways":"Clear!":"Dodge the volley";["ruler","discs","return"].includes(e.move)&&(x="Shoot it back!"),["serve","rally"].includes(e.move)&&(x="Shoot it back!"),["eggs","prompt"].includes(e.move)&&(x="Shoot the eggs!"),(e.reserve||e.move==="riff"||e.move==="solo")&&(x="Jump or strafe"),(e.move==="fill"||e.move==="encore")&&(x=o?"Keep moving":"Clear!"),en(c.children[1],x),c.classList.toggle("clear",x==="Clear!"),ps(c.children[2],e.wind/e.delay)}let u=ch(Ln(n.p,e)-n.p.a),h=we("bubble");if(h.hidden=!n.talk||!!e.wind||Math.abs(u)>Vc()*.95,!h.hidden){en(h,n.banter);let x=Em(e),y=x.x<-.12?1:-1,d=innerWidth<=innerHeight,m=d?12:Math.min(23,14*innerHeight/innerWidth+5),S=50+50*x.x+m*y;h.classList.toggle("right",y>0),h.style.left=oo(20,_a(80,S))+"%",h.style.top=oo(23,_a(41,50-50*x.y-(d?6:1)))+"%"}let f=we("behind");en(f,Math.abs(u)>Vc()&&!n.result?u<0?"\u25C0  "+t.id:t.id+"  \u25B6":""),f.classList.toggle("left",u<0),we("blood").style.color=n.ouch?"#ff2025":"#39faf0",we("blood").style.opacity=n.ouch?n.ouch*2.4:n.shield?.33:n.rush?.25:o?.18:0,o&&!n.shield&&!n.rush&&(we("blood").style.color="#ff2840"),en(we("pop"),n.result?n.result==="win"?"K.O.!":"DOWN!":n.popTime>0?n.banner:"");let p=n.introTime?"Blue pads launch   \u2022   Gold tokens double damage":!n.rounds&&n.time<5?ri?"Drag Fire to aim and shoot":"Aim with mouse   \u2022   Click to fire":n.reload?"Reloading\u2026":l?"Fire to return!":Ts(n)&&!n.onTarget()?Ts(n)?.block.solid?"Jump to climb   /   Dash to flank":"Break cover for supplies":n.time<6&&!r?ri?"Jump over shots   /   Dash to counter":"Space   \u2022   Jump      /      Shift   \u2022   Dash":"";en(we("hint"),n.result||r||n.popTime?"":p),en(we("hp"),n.hp+" HP"),en(we("gunname"),a?"Rapid "+Math.ceil(n.boost)+"s":n.gun?"Panini":"CC-9000"),en(we("ammo"),n.ammo+" / "+n.cap),en(we("ability"),n.shield?"Shield active":n.charge===10?ri?"Tap shield":"Q   \u2022   Shield ready":"Shield"),en(we("skill").children[1],n.shield?tr(n.shield):$u(n.charge*10)+"%"),we("skill").classList.toggle("charged",n.charge===10||n.shield>0),we("vitals").classList.toggle("low",n.hp<34),we("power").style.opacity=n.charge===10?1:.52,we("dash").style.opacity=n.dash?.48:1}var Ku=0;function zm(n){requestAnimationFrame(zm);let e=_a(.1,oo(1e-4,(n-Ku)/1e3));if(Ku=n,gs&&Nm(e),!!Pn){for(tn.x=+!!Cn.KeyD-+!!Cn.KeyA+jc,tn.y=+!!(Cn.KeyW||Cn.ArrowUp)-+!!(Cn.KeyS||Cn.ArrowDown)+Qc,tn.turn=+!!Cn.ArrowRight-+!!Cn.ArrowLeft,tn.fire=!!(ao||Cn.KeyF);Pn&&e>0;){let t=_a(e,.02);ot.step(t,tn),e-=t}Pn&&((!ot.cutIn||we("rage").hidden)&&Xu(ot),Bm())}}Promise.all([bm,document.fonts.load("32px Impactful"),document.fonts.load("24px Display")]).then(([n])=>{if(!n)throw new Error("Texture missing");let e=new URLSearchParams(location.search),t=e.get("cam");Yi.includes(t)?Zu(Yi.indexOf(t)):e.has("levels")?Dm():ai.includes(e.get("boss"))?so(ai.indexOf(e.get("boss")),!0):tf(),requestAnimationFrame(zm)}).catch(n=>{console.error(n),ms.innerHTML='<div><h2>Paper jam</h2><p class="summary">Some game files failed to load. Check your connection and reload.</p></div>'});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
