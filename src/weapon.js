import {cue} from './sasson.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// The weapon has its own camera, so walls never clip the barrel. Local -Z points downrange.
const {PI,sin,cos,min,max,exp,pow}=Math
const carbon=0x111324,steel=0x454e63,silver=0xb9cad1,ink=0x090d18,
 amber=0xff6a0c,gold=0xffb62b,teal=0x008581,ice=0x61fff5
let view,eye,gear,strobe,shells,owner,shown=0,lastShot=0,lastTime=0,turn=0,pitch=0,sway=0,lift=0
function group(parent){
 let g=new T.Group();parent.add(g);g.userData.pieces=[[],[]];return g
}
function part(g,shape,c,x,y,z,r=0,s=0,t=0,lit=0){
 const geo=shape.index?shape.toNonIndexed():shape
 geo.rotateX(r);geo.rotateY(s);geo.rotateZ(t);geo.translate(x,y,z)
 const color=new T.Color(c),rgb=new Float32Array(geo.attributes.position.count*3)
 for(let i=0;i<rgb.length;i+=3)color.toArray(rgb,i)
 geo.setAttribute('color',new T.BufferAttribute(rgb,3))
 g.userData.pieces[lit].push(geo)
}
function box(g,c,x,y,z,w,h,d,r=0,t=0,lit=0){
 part(g,r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),c,x,y,z,0,0,t,lit)
}
function pipe(g,c,x,y,z,r,l,lit=0,sides=12){
 part(g,new T.CylinderGeometry(r,r,l,sides),c,x,y,z,PI/2,0,0,lit)
}
function finish(g){
 // One draw per material per moving part.
 for(let [light,items] of g.userData.pieces.entries()){
  if(!items.length)continue
  const m=light?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshPhongMaterial({vertexColors:true,specular:0x343642,shininess:34,flatShading:true})
  g.add(new T.Mesh(mergeGeometries(items),m))
  for(let a of items)a.dispose()
 }
 delete g.userData.pieces
}
function tex(w,h){
 let c=document.createElement('canvas');c.width=w;c.height=h
 let m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.magFilter=T.NearestFilter
 return m
}
function rig(heavy){
 const root=group(view),slide=group(root),wheel=group(root),feed=group(root),arm=group(root)
 const paint=heavy?teal:amber,shine=heavy?0xffd565:ice
 const B=(...a)=>box(root,...a)
 // Receiver, stock, side armor and rails
 B(carbon,0,-.042,0,.138,.178,.219,.021)
 B(steel,0,.003,0,.141,.124,.181,.019)
 B(paint,0,.008,.014,.148,.122,.15,.018)
 B(ink,0,.013,.076,.14,.112,.052,.013)
 B(silver,0,.014,.094,.129,.097,.024,.012)
 B(carbon,0,.015,.1,.121,.091,.02,.011)
 B(ink,0,.019,.11,.108,.057,.009,.004)
 B(paint,0,-.025,.101,.095,.01,.018,.003)
 for(let j of [-1,1]){
  let x=j*.073
  B(carbon,x,0,-.035,.018,.085,.206,.005)
  B(paint,x,.009,-.034,.023,.072,.186,.006)
  B(steel,x,.046,-.044,.017,.012,.155,.004)
  B(ink,x*1.16,.014,-.038,.005,.027,.113)
  for(let i=0;i<5;i++)B(shine,x*1.198,.014,-.08+i*.021,.003,.014,.012,0,0,1)
  for(let y of [-.021,.053]){
   pipe(root,steel,j*.053,y,.111,.005,.005,0,6)
   pipe(root,ink,j*.053,y,.114,.002,.002,0,6)
  }
  // Rear sight prongs with luminous tips
  B(carbon,j*.047,.074,-.036,.015,.034,.037,.004)
  B(shine,j*.047,.08,-.016,.007,.008,.003,0,0,1)
 }
 for(let i of [-1,1]){
  // Armored joint between the receiver and the magazine. Bolts catch the muzzle light.
  B(ink,i*.063,.061,-.093,.024,.015,.077,.004)
  for(let j=0;j<5;j++)B(gold,i*.063,.069,-.122+j*.015,.023,.003,.008,0,0,1)
  pipe(root,silver,i*.069,.053,.069,.012,.032,0,8)
  pipe(root,ink,i*.069,.053,.087,.007,.006,0,6)
  B(steel,i*.047,.071,.026,.009,.007,.089)
  B(carbon,i*.047,.071,.042,.014,.011,.016,.002)
 }
 B(steel,0,.053,-.152,.075,.016,.14,.003)
 for(let i=0;i<8;i++)B(carbon,0,.065,-.212+.015*i,.071,.015,.009)
 box(slide,ink,0,.062,.005,.076,.02,.158,.005)
 box(slide,paint,0,.074,.009,.067,.017,.129,.005)
 for(let i=0;i<6;i++)box(slide,carbon,0,.083,-.041+.016*i,.046,.004,.009)
 box(slide,shine,0,.074,.075,.047,.007,.003,0,0,1)
 // Side cassette with a glowing charge cell
 box(feed,carbon,-.076,-.065,-.014,.066,.11,.129,.012)
 box(feed,steel,-.083,-.051,-.014,.068,.079,.112,.008)
 box(feed,ink,-.09,-.049,-.014,.064,.058,.094,.006)
 for(let k=-1;k<=1;k++){
  let z=-.014+k*.03
  box(feed,shine,-.122,-.047,z,.01,.041,.02,.004,0,1)
  box(feed,silver,-.121,-.021,z,.013,.01,.023,.003)
 }
 box(feed,paint,-.088,-.093,-.014,.073,.021,.119,.004)
 // Supporting gauntlet with articulated foregrip
 pipe(arm,carbon,-.053,-.083,-.187,.043,.135)
 part(arm,new T.CylinderGeometry(.047,.058,.225,9),0x28243a,-.101,-.152,-.135,-.61,0,-.63)
 box(arm,steel,-.094,-.115,-.16,.072,.04,.091,.009,-.48)
 box(arm,paint,-.094,-.105,-.16,.071,.012,.074,.004,-.48)
 for(let i=0;i<4;i++){
  box(arm,carbon,-.065,-.05,-.235+i*.025,.049,.068,.023,.01,-.2)
  box(arm,steel,-.083,-.04,-.235+i*.025,.016,.025,.021,.006,-.3)
 }
 box(arm,0x322c44,-.074,-.026,-.161,.037,.077,.042,.013,-.37)
 if(!heavy){
  // Rotary bank of six powered staplers.
  pipe(root,steel,0,0,-.165,.069,.099)
  pipe(root,carbon,0,0,-.212,.075,.038)
  pipe(root,paint,0,0,-.235,.073,.022)
  pipe(root,shine,0,0,-.248,.067,.006,1)
  for(let i=0;i<6;i++){
   const x=sin(PI*i/3)*.046,y=cos(PI*i/3)*.046
   pipe(wheel,steel,x,y,-.363,.021,.213)
   pipe(wheel,carbon,x,y,-.338,.017,.119)
   pipe(wheel,shine,x,y,-.35,.018,.063,1)
   for(let z of [-.27,-.306,-.393,-.458])pipe(wheel,silver,x,y,z,.022,.011)
  }
  for(let z of [-.28,-.42]){
   pipe(wheel,carbon,0,0,z,.077,.042)
   pipe(wheel,paint,0,0,z,.078,.024)
   for(let i=0;i<12;i++){
    const a=PI*i/6
    box(wheel,ink,sin(a)*.077,cos(a)*.077,z,.017,.006,.026,0,-a)
   }
  }
  pipe(wheel,carbon,0,0,-.469,.072,.024)
  pipe(wheel,shine,0,0,-.477,.073,.006,1)
 }else{
  // Sandwich press, double stack of three barrels, two spring-loaded toasties.
  box(root,teal,0,-.01,-.202,.194,.143,.22,.024)
  box(root,carbon,0,.046,-.218,.176,.041,.176,.013)
  for(let i of [-1,1]){
   box(root,silver,.049*i,.058,-.216,.063,.024,.166,.006)
   box(root,ink,.049*i,.071,-.216,.042,.006,.148,.003)
   box(wheel,0xa64718,.05*i,.067,-.213,.029,.112,.122,.011)
   box(wheel,0xffb548,.05*i,.069,-.213,.031,.097,.11,.009)
   box(wheel,0xc77126,.05*i,.113,-.213,.047,.023,.129,.011)
   box(wheel,0xffc66a,.05*i,.116,-.213,.039,.023,.116,.009)
   for(let j=-2;j<=2;j++)box(wheel,0xb3551d,.05*i,.127,-.213+.018*j,.026,.004,.007)
   for(let j=-1;j<=1;j++){
    const y=j*.049
    pipe(arm,carbon,i*.049,y,-.375,.026,.162)
    for(let k=0;k<4;k++)pipe(arm,0xff6216,i*.049,y,-.322-.022*k,.027,.01,1)
    pipe(arm,steel,i*.049,y,-.425,.032,.042)
    pipe(arm,gold,i*.049,y,-.438,.033,.011)
   }
   box(root,silver,i*.095,.006,-.187,.022,.106,.173,.008)
   for(let j=0;j<5;j++)box(root,carbon,i*.105,.01,-.253+j*.029,.009,.077,.018,.004)
  }
 }
 for(let group of [root,wheel,feed,slide,arm])finish(group)
 const lcd=tex(240,112),screen=new T.Mesh(new T.PlaneGeometry(.094,.046),new T.MeshBasicMaterial({map:lcd}))
 screen.position.set(0,.018,.115);root.add(screen)
 const glow=tex(256,256),c=glow.image.getContext('2d')
 c.translate(128,128)
 let grad=c.createRadialGradient(0,0,1,0,0,124)
 for(let [stop,hex]of [[0,'#fff'],[.22,'#fffae9'],[.42,heavy?'#ffdc42':'#aaffff'],[.72,heavy?'#f94f19':'#17beff'],[1,'#20103e00']])grad.addColorStop(stop,hex)
 c.beginPath()
 for(let i=0;i<32;i++){let a=i*PI/16,r=i%2?29+(i*57)%17:83+(i*39)%42;c.lineTo(r*cos(a),r*sin(a))}
 c.closePath();c.fillStyle=grad;c.fill()
 c.globalAlpha=.4;c.fillRect(-128,-128,256,256)
 const flash=new T.Sprite(new T.SpriteMaterial({map:glow,depthTest:false,depthWrite:false,blending:T.AdditiveBlending}))
 flash.position.set(0,0,-.51);root.add(flash)
 return {root,wheel,feed,slide,arm,lcd,flash}
}
// PDF-614. A drainpipe, a paper tray and a very large attachment.
function launcher(){
 const root=group(view),slide=group(root),wheel=group(root),feed=group(root),arm=group(root)
 const olive=0x3d4a86,red=0xe52b45,paper=0xfff8e2,lamp=0xff5a76
 const B=(...a)=>box(root,...a)
 // Barrel, with a flared mouth and two clamps
 pipe(root,olive,0,.012,-.21,.079,.43,0,18)
 pipe(root,carbon,0,.012,-.05,.086,.12,0,18)
 pipe(root,steel,0,.012,-.28,.085,.03,0,18)
 pipe(root,steel,0,.012,-.355,.085,.022,0,18)
 part(root,new T.CylinderGeometry(.108,.08,.075,18),carbon,0,.012,-.45,-PI/2)
 part(root,new T.CylinderGeometry(.111,.102,.02,18),red,0,.012,-.488,-PI/2)
 pipe(root,0x06070f,0,.012,-.497,.09,.006,1,18)
 for(let i=0;i<8;i++){
  const a=i*PI/4
  pipe(root,gold,.086*sin(a),.012+.086*cos(a),-.28,.006,.036,0,6)
 }
 for(const s of [-1,1]){
  B(carbon,s*.079,.012,-.17,.016,.05,.19,.004)
  for(let i=0;i<6;i++)B(lamp,s*.089,.012,-.245+i*.03,.004,.022,.015,0,0,1)
 }
 // Shoulder block and grip
 B(carbon,0,-.05,.01,.125,.12,.2,.018)
 B(olive,0,-.036,.02,.134,.08,.16,.014)
 B(ink,0,.018,.104,.122,.076,.014,.006)
 B(steel,0,.062,.08,.1,.014,.05,.004)
 // Paper tray: the attachment rides on top, held by one binder clip
 box(slide,carbon,0,.097,-.12,.15,.014,.21,.004)
 for(let i=0;i<7;i++)box(slide,i%3===2?0xd9d3c0:paper,.002*(i%2?1:-1),.108+.0085*i,-.12+.003*(i%3-1),.13,.0068,.182)
 box(slide,red,0,.137,-.205,.07,.05,.02,.004)
 for(const s of [-1,1])box(slide,silver,s*.021,.172,-.203,.006,.036,.006)
 box(slide,silver,0,.189,-.203,.046,.006,.006)
 for(let i=0;i<4;i++)box(slide,0x53607f,-.012,.166,-.075-.028*i,.08,.001,.008)
 // Printer cartridge on the side
 box(feed,carbon,-.1,-.03,-.03,.05,.09,.12,.01)
 for(let k=0;k<3;k++)box(feed,[0x20d7ff,0xff3fa4,0xffd83a][k],-.127,-.03,-.065+k*.034,.006,.05,.022,0,0,1)
 // Support hand
 pipe(arm,carbon,-.02,-.093,-.27,.038,.12)
 part(arm,new T.CylinderGeometry(.047,.058,.225,9),0x28243a,-.085,-.165,-.21,-.61,0,-.5)
 for(let i=0;i<4;i++)box(arm,carbon,-.04,-.07,-.318+i*.026,.075,.04,.023,.01,-.2)
 box(arm,olive,-.075,-.115,-.235,.071,.014,.074,.004,-.4)
 for(const g of [root,wheel,feed,slide,arm])finish(g)
 const lcd=tex(240,112),screen=new T.Mesh(new T.PlaneGeometry(.098,.048),new T.MeshBasicMaterial({map:lcd}))
 screen.position.set(0,.018,.1125);root.add(screen)
 const glow=tex(128,128),c=glow.image.getContext('2d'),grad=c.createRadialGradient(64,64,2,64,64,62)
 grad.addColorStop(0,'#fff');grad.addColorStop(.3,'#fff2b8');grad.addColorStop(.6,'#ff6a2e');grad.addColorStop(1,'#ff2a4400')
 c.fillStyle=grad;c.fillRect(0,0,128,128)
 const flash=new T.Sprite(new T.SpriteMaterial({map:glow,depthTest:false,depthWrite:false,blending:T.AdditiveBlending}))
 flash.position.set(0,.012,-.56);root.add(flash)
 return {root,wheel,feed,slide,arm,lcd,flash}
}
function display(o,g,heavy){
 const text=g.reload?'LOAD':String(g.ammo).padStart(2,'0')
 const charged=g.streak%g.tune.bolt===g.tune.bolt-1
 let key=text+':'+g.charge+':'+charged
 if(key===o.last)return
 o.last=key
 const c=o.lcd.image.getContext('2d'),tint=charged?'#f690ff':g.charge===10?'#ff48c8':['#5ffff0','#ffbd3e','#ff8296'][heavy]
 c.fillStyle='#020717';c.fillRect(0,0,240,112);c.fillStyle=tint
 c.font='74px Impactful';c.fillText(text,9,78,102)
 c.font='bold 29px Display';c.fillText(charged?'POWER':['CC-9000','PANINI','PDF-614'][heavy],126,39,102)
 c.fillStyle='#fff2da';c.fillText(charged?'SHOT':g.charge===10?'ALL!':'REPLY',126,73,102)
 for(let i=0;i<10;i++){c.fillStyle=i<g.charge?tint:'#263441';c.fillRect(7+23*i,91,19,13)}
 o.lcd.needsUpdate=true
}
function init(){
 view=new T.Scene();eye=new T.PerspectiveCamera(56,1,.012,4)
 gear=[rig(false),rig(true),launcher()]
 view.add(new T.HemisphereLight(0xfafaff,0x9295c8,1.35))
 for(let [color,intensity,x,y,z] of [[0xffedd9,2.33,-1,3,1],[0x66caff,3,2,1,-3],[0xff9362,1.25,-2,-1,-2]]){
  let lamp=new T.DirectionalLight(color,intensity);lamp.position.set(x,y,z);view.add(lamp)
 }
 strobe=new T.PointLight(ice,0,1.5);view.add(strobe)
 shells=Array.from({length:9},()=>{
  let s=group(view);pipe(s,gold,0,0,0,.006,.026,0,7);pipe(s,carbon,0,0,.005,.0063,.006);pipe(s,silver,0,0,-.012,.0067,.004);finish(s);s.visible=false;return s
 })
}
export function prepareWeapon(renderer){
 if(view)return
 init();renderer.compile(view,eye)
}
export function viewWeapon(renderer,g,aspect){
 if(g.result)return
 if(!view)init()
 const t=g.time,dt=min(.08,max(0,t-lastTime)),p=g.p
 if(owner!==g){
  owner=g;shown=0;lastShot=0;turn=p.a;pitch=p.pitch;sway=lift=0
  for(let s of shells)s.visible=false
 }
 lastTime=t
 if(eye.aspect!==aspect){eye.aspect=aspect;eye.updateProjectionMatrix()}
 let heavy=g.gun,age=t-g.shotAt,change=t-g.swapAt
 if(change>.075||g.recoil)shown=heavy
 gear.forEach((o,i)=>o.root.visible=i===shown)
 let o=gear[shown],size=min(1,aspect*1.1),reloading=g.reload/g.tune.reload,drop=sin(PI*reloading)
 const swap=change<.18?sin(change/.18*PI):0
 const hot=g.bolt>.11,sprint=sin(PI*g.rush/.235)
 const kick=sin(min(PI,age*(heavy?20:38)))*exp(-age*(heavy?8:13))*(hot?1.28:1)*(heavy===2?1.45:1)
 const jolt=sin(g.stinger/.49*PI)*sin(g.enemyBearing-p.a)
 const pump=heavy===1&&age<.43?max(0,sin((age-.115)*10)):0
 let spring=sin(age*32)*exp(-age*8),w=p.grounded?g.walk:0,b=g.bob
 const flight=max(-1,min(1,p.vy*.12)),landing=sin(g.land*PI/.205)
 let yaw=sin(p.a-turn);sway+=(max(-.064,min(.064,yaw*.48))-sway)*min(1,dt*17)
 lift+=(max(-.035,min(.035,(p.pitch-pitch)*.44))-lift)*min(1,dt*17)
 pitch=p.pitch;turn=p.a
 const impact=(g.impact/.45)**2
 const roll=-flight*.136-impact*g.thump*.38-drop*.81+.048*sin(b)*w+sway*1.8+spring*.098-jolt*.34-.11*pump-.24*sprint
 o.root.scale.setScalar(.94*size)
 o.root.rotation.set(.082+kick*(heavy?.27:.13)-drop*.06+lift,.171+drop*.36+sway,roll,'YXZ')
 o.root.position.set((.158+.009*sin(b)*w+sway*.52-drop*.014+.03*jolt+.035*sprint)*size*min(1,aspect*1.12),-.185*size-.029*flight-.048*landing-.086*impact-(1-size)*.155-.097*swap-.018*drop+.008*sin(2*b)*w+.003*sin(2.3*t)-lift-.049*sprint+.004*spring-.011*pump,(-.483+kick*(heavy?.058:.031))*max(.82,size))
 // Hands down while somebody is making an entrance, and up in time for it.
 const s=g.sasson,down=g.arrival?1-max(0,min(1,(g.arrival.t-4.72)/.42)):s?.mode==='entrance'?min(1,s.t/.35)*(1-max(0,min(1,(s.t-cue.fight+.5)/.42))):0,low=down*down*(3-2*down)
 if(low>.995)return
 o.root.position.y-=low*.42*size;o.root.rotation.x-=low*.75;o.root.rotation.z-=low*.35
 o.slide.position.z=kick*.06+drop*.055
 o.feed.position.set(-drop*.045,-pow(drop,3)*.19,.016*drop)
 o.arm.position.z=pump*.092+drop*.047
 if(!shown)o.wheel.rotation.z=(g.rounds-Math.exp(-age*19))*PI/3
 else if(shown===1)o.wheel.position.y=.061*spring-drop*.055
 else{
  // One fewer page on top after every shot, until it reloads.
  o.slide.position.y=-drop*.09-(1-g.ammo/g.cap)*.028;o.slide.rotation.z=.05*spring
 }
 display(o,g,shown)
 const power=max(0,1-age/(heavy?.127:.086))
 strobe.intensity=power*(heavy?.76:.42)
 if(power){
  strobe.color.setHex(hot?0xd61eff:heavy?amber:ice)
  o.flash.material.color.setHex(hot?0xff71fa:0xffffff)
  o.flash.getWorldPosition(strobe.position);strobe.position.y+=.11
  o.flash.material.rotation=t*21;o.flash.material.opacity=min(1,power*1.7)
  o.flash.scale.setScalar(size*(hot?.57:heavy?.425:.262)*Math.sqrt(power))
 }
 o.flash.visible=power>0
 if(lastShot!==g.rounds){
  lastShot=g.rounds
  for(let i=0;i<(heavy===2?0:heavy?3:1);i++){
   let s=shells[(lastShot*2+i)%shells.length]
   s.visible=true;s.at=t;s.v=.67+Math.random()*.4;s.side=i===1?1:-1;s.speed=.54+Math.random()*.57
  }
 }
 for(let s of shells)if(s.visible){
  let a=t-s.at
  if(a>.49){s.visible=false;continue}
  s.position.set((.105+s.side*s.speed*a)*size,(-.127+s.v*a-3.3*a*a)*size,(-.52+a*.38)*size)
  s.rotation.set(a*22,a*17+s.speed,a*13)
 }
 renderer.autoClear=false;renderer.clearDepth();renderer.render(view,eye);renderer.autoClear=true
}
