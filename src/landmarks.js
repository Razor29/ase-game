import * as T from 'three'
const {sin,cos,PI}=Math
// Structural details are built at world scale, independently of the horizon.
export function landmarks(g,kit){
 const {cylinder,stamp,painted,lit,box,glow,flat,ao,pool,geo,material,mesh,scene,mat,maps,machines,light,add,color,edge,black,gold,ivory,blue,tint,decal,slogans}=kit
 const {level:n,room:r}=g,{w,h}=r
 const goldTrim=n===0||n===6,open=n===2||n===8
 const enamel=tint(color,.21),brass=tint(color,.67)
 const bulb=mat({map:light,color,...add,opacity:.76})
 const icon=mat({map:maps[g.data.emblem],alphaTest:.18})
 for(const b of r.terrain){
  if(b.style!=='post')continue
  const {x,z,height:y,rx:R}=b
  flat(pool,x,.019,z,4.1,4.1)
  if(goldTrim){
   cylinder(x,y/2,z,.79*R,y,black,false,.68*R)
   for(let j=0;j<12;j++){
    const a=j*PI/6
    cylinder(x+cos(a)*.74*R,y*.53,z+sin(a)*.74*R,.055,y-.68,j%3===0?gold:brass,j%3===0,.042,7)
   }
   for(const yy of [.14,.36,.69,y-.89,y-.63,y-.26]){
    cylinder(x,yy,z,R,.21,brass,false,R*.94)
    cylinder(x,yy+.105,z,R,.035,ivory,true)
   }
   cylinder(x,y+.13,z,R*1.24,.56,black,false,R*1.38)
   cylinder(x,y+.14,z,R*1.28,.16,color,true)
   cylinder(x,(y+7.5)/2,z,.36,7.5-y,enamel)
  }else if(n===8){
   for(let j=0;j<17;j++)cylinder(x,.16+j*.303,z,.29,.317,j%2?0x844734:0xa96738,false,.238,8)
   for(let j=0;j<11;j++){
    const a=j*2.4
    for(let k=0;k<6;k++){
     const d=.19+.42*k
     box(x+d*cos(a),y+.12*sin(j)+.35*sin(k*.9)-.06*k,z-d*sin(a),.57,.085,.25+.44*sin(k*PI/6),[0x1ebe77,0x047a6d,0x8adb42][j%3],false,a,.72*cos(k*.75)-.25)
    }
   }
   for(let k=0;k<9;k++)cylinder(x,1+.29*k,z,.304,.043,ivory,true)
  }else if(n===4||n===7){
   // Concert trusses, cross-braced on all faces.
   for(let s of [-1,1])for(let d of [-1,1]){
    const a=d===1?0:PI/2
    cylinder(x+s*R*.77,3.56,z+d*R*.77,.071,7.12,brass)
    for(let j=0;j<8;j++)box(x+s*sin(a)*R*.77,.45+.88*j,z+s*cos(a)*R*.77,Math.hypot(1.54*R,.89),.051,.051,j%2?color:enamel,true,a,j%2?.76:-.76)
   }
   if(n===4){
    box(x,1.3,z,2*R,2.6,2*R,black)
    for(let s of [-1,1])for(let y of [.66,1.86]){
     for(let j=0;j<4;j++){
      const size=.58-.14*j
      stamp(j===1?lit:painted,new T.CylinderGeometry(size,size,.06,24).rotateX(PI/2),[0x3a415b,edge,0x161328,0x50475b][j],x,y,z+s*(R+j*.062))
     }
    }
   }
  }else{
   cylinder(x,.5*y,z,R,y,n===2?edge:black,false,R,10)
   for(const yy of [.21,.44,2.75,3.09,y-.44,y-.09]){
    cylinder(x,yy,z,R*1.1,.17,black)
    cylinder(x,yy+.012,z,R*1.13,.054,color,true)
   }
   for(let s of [-1,1]){
    decal(icon,x,1.63,z+s*(R+.016),R*1.46,R*1.46,s===1?0:PI)
    if(n===3||n===5){
     for(let k=0;k<11;k++){
      box(x+s*(R+.014),.59+k*.174,z,.034,.078,R*1.18,k%4?color:edge,true)
      box(x+s*R*.82,.59+k*.174,z+R*.64,.095,.081,.09,k%3?edge:ivory,true)
     }
    }
   }
  }
  glow(color,x,3.17,z,2.53,.48)
 }
 const badgeY=n===1?4.63:4.96
 const stageZ=-h*.69
 const group=new T.Group();scene.add(group)
 group.position.set(0,badgeY,stageZ)
 const shine=material({color:gold,emissive:0x804617,flatShading:true})
 const neon=mat({color:ivory})
 function part(geom,m,x=0,y=0,z=0){return mesh(m,geo(geom),x,y,z,group)}
 function ring(rad,cross,m){return part(new T.TorusGeometry(rad,cross,8,48),m)}
 if(n===0){
  // A real crown, with alternating raised tips.
  part(new T.CylinderGeometry(1.14,1.04,.55,16),shine,0,-.29)
  for(let y of [-.55,-.07])ring(1.11,.058,neon).rotation.x=PI/2
  for(let j=0;j<10;j++){
   const a=j*PI/5,H=j%2?.64:1.12
   part(new T.ConeGeometry(.46,H,4),shine,sin(a)*1.134,H*.5-.12,cos(a)*1.134).rotation.y=a
   part(new T.OctahedronGeometry(.115),neon,sin(a)*1.13,H-.07,cos(a)*1.13)
   part(new T.OctahedronGeometry(.166),mat({color:0xff2070}),sin(a)*1.14,-.3,cos(a)*1.14)
  }
  group.rotation.x=.21
 }else if(n===1){
  part(new T.CylinderGeometry(1.72,1.72,.14,48),shine)
  part(new T.CircleGeometry(1.73,48),mat({map:maps.planet,side:T.DoubleSide}),0,.079).rotation.x=-PI/2
  ring(2.03,.031,neon).rotation.x=PI/2
  ring(2.24,.023,mat({color:blue})).rotation.x=1.29
  part(new T.IcosahedronGeometry(.29,1),shine,2.04)
  group.rotation.x=.47
 }else if(n===3||n===7){
  const egg=part(new T.SphereGeometry(1,32,16),n===3?shine:neon)
  egg.scale.y=n===3?1.33:1
  for(let k=0;k<3;k++){
   const orbit=ring(1.53+k*.23,.032,mat({color:k===1?edge:color}))
   orbit.rotation.set(1.22,.6,k*PI/3)
  }
 }else{
  ring(1.39,.094,shine);ring(1.58,.028,neon)
  part(new T.CircleGeometry(1.38,48),mat({color:black}))
  part(new T.PlaneGeometry(2.24,2.24),icon,0,0,.05)
 }
 glow(color,0,0,0,5.84,.38,group)
 machines.push(t=>{
  group.position.y=badgeY+.17*sin(t*1.9)
  group.rotation.y=n===0||n===1||n===3||n===7?t*.61:.38*sin(t*1.41)
  group.rotation.z=.132*sin(t*1.32)
 })
 if(!open){
  // Upper span and suspended lamps across the front of the stage.
  for(let s of [-1,1]){
   const z=s*h*.48
   box(0,6.76,z,1.85*w,.48,.67,black)
   box(0,6.52,z,1.85*w,.072,.74,edge,true)
   for(let i=-3;i<=3;i++){
    const x=i*w*.244
    cylinder(x,6.23,z,.37,.55,black,false,.26)
    cylinder(x,5.99,z,.345,.097,color,true)
    decal(bulb,x,5.97,z+.33,2.74,2.74)
    flat(pool,x,.018,z,5.73,4.2)
   }
  }
 }
 if(n===4){
  for(const s of [-1,1])for(let i=0;i<11;i++){
   const x=s*(2.56+i*.52)
   const bar=mesh(mat({color:i%3===0?edge:color}),geo(new T.BoxGeometry(.34,1,.22)),x,2.36,-8.6)
   machines.push(t=>{const v=.37+(1+sin(i*.81+t*7))*(.46+g.boss.pulse*2.52);bar.scale.y=v;bar.position.y=1.4+v/2})
  }
 }
 if(n===5||n===3){
  for(let side of [-1,1]){
   const x=side*(n===3?6.66:4.21)
   box(x,5.21,0,.45,.41,h*1.8,black);box(x,5,0,.46,.073,h*1.8,color,true)
   for(let j=0;j<5;j++){
    const z=h*(j-2)*.335
    cylinder(x,4.66,z,.029,.79,ivory)
    const billboard=new T.Sprite(new T.SpriteMaterial({map:maps[n===5?5:2],transparent:true,depthWrite:false}))
    scene.add(billboard);kit.surface.push(billboard.material);billboard.position.set(x,3.93,z);billboard.scale.setScalar(1.07)
    machines.push(t=>{billboard.material.rotation=.14*sin(t*2+j)})
   }
  }
 }
 for(const s of [-1,1]){
  const x=s*(w-.49)
  box(x,3.97,0,.15,1.04,8,black)
  decal(slogans[s<0?0:1],x-s*.085,3.97,0,7.68,.92,-s*PI/2)
 }
}
