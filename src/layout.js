// Metres. A signed slope points downhill. The renderer and the collision
// model both sample the same planes, including the ends of the ramps.
export function layout(id){
 const terrain=[],pads=[],prizes=[]
 function deck(x,z,w,d,height,style='deck',slope=''){
  const dx=slope.endsWith('x'),sign=slope.startsWith('-')?1:-1
  terrain.push({x,z,rx:w/2,rz:d/2,height,style,solid:true,
   ax:slope&&dx?height*sign/w:0,az:slope&&!dx?height*sign/d:0})
 }
 const ramp=(x,z,w,d,h,dir)=>deck(x,z,w,d,h,'ramp',dir)
 const post=(x,z,size=1.16,h=5.85)=>deck(x,z,size,size,h,'post')
 const pad=(x,z)=>pads.push({x,z})
 const prize=(x,z)=>prizes.push({x,z,wait:0})
 let w,h
 switch(id){
 case 'gal': // Double staircase, side balconies, and the royal dais.
  w=12.2;h=11.6
  deck(0,-8.8,12,3.8,1.5);ramp(0,-5.65,4.2,2.5,1.5,'z')
  deck(0,-9.38,5,2.6,2.62);prize(0,-9.3)
  for(const s of [-1,1]){
   deck(7.95*s,-3.9,3.9,13.6,1.5);ramp(7.95*s,4.65,3.9,3.5,1.5,'z')
   post(5.25*s,-3.93);post(5.43*s,5.96,1.37)
   pad(4.62*s,-.9);prize(7.96*s,.65)
  }
  deck(0,9,8,2.8,1.15);break
 case 'elad': // Two offset observatory terraces and a stepped telescope base.
  w=11.6;h=13.1
  for(const s of [-1,1]){
   deck(s*7.9,s*.75,3.8,13,1.34)
   ramp(s*7.9,s*9.05,3.8,3.6,1.34,s>0?'z':'-z')
   deck(s*3.8,s*9.5,4.4,3.8,1.4)
   deck(s*6.45,-s*6.83,5,2.16,2.58)
   prize(s*6.45,-s*6.78);pad(s*4.87,-s*3.4)
   post(-s*3.92,s*5.92,1.32)
  }
  deck(0,-10.4,5.4,3.3,1.52);ramp(0,-7.3,3.1,2.9,1.52,'z');break
 case 'michael': // Four corners and two opposing ring entrances.
  w=11.1;h=10.15
  for(const s of [-1,1]){
   deck(0,s*7.47,8,2.94,1.3);prize(0,s*7.28)
   ramp(0,s*5,3.8,2,1.3,s<0?'z':'-z')
   for(const t of [-1,1]){post(4.88*s,4.84*t,.94,4.22);deck(s*7.7,4.63*t,3.28,4.6,1.15)}
   pad(s*4.85,0);deck(s*7.7,0,3.28,4.66,2.45)
  }
  break
 case 'sean': // Mirrored data aisles and elevated egg incubators.
  w=13.55;h=11.45
  for(const s of [-1,1]){
   for(const t of [-1,1]){
    post(6.66*s,4.55*t,1.51,5.85);post(10.98*s,1.55*t,1.37,4.65)
   }
   deck(6.66*s,0,1.51,7.6,1.22)
   deck(9.13*s,0,3.42,11.2,2.55);prize(9.13*s,0)
   ramp(9.13*s,7.7*s,3.42,4.2,2.55,s>0?'z':'-z')
   pad(5.32*s,2.62*s)
   deck(1.9*s,-8.13*s,6.65,2.8,1.48)
  }
  break
 case 'daniel': // Main stage, satellite risers and sound booth.
  w=13.9;h=11.85
  deck(0,-8.23,17,4.62,1.35)
  ramp(0,-4.61,3.2,2.62,1.35,'z')
  deck(0,-9,6.35,2.94,2.48);prize(0,-8.81)
  for(const s of [-1,1]){
   post(s*6.14,-2.63,1.39,5.84);post(s*6.14,4.64,1.39,5.84)
   deck(s*9.28,.06,4.9,3.25,1.33);ramp(s*9.28,3.4,4.9,3.43,1.33,'z')
   prize(s*9.28,0);pad(s*4.13,-4.26)
  }
  deck(0,8.56,7.84,3.37,1.5);break
 case 'yehuda': // Three inspection aisles with short cuts through the cold store.
  w=10.9;h=14.85
  for(const s of [-1,1]){
   deck(s*6.83,-3.2*s,2.8,11.2,1.4)
   ramp(s*6.83,3.91*s,2.8,3.02,1.4,s>0?'z':'-z')
   post(4.21*s,-4.12*s,1.22);post(4.21*s,-8.15*s,1.22)
   deck(2.82*s,10.89*s,9.3,4,1.39)
   ramp(1.2*s,7.41*s,3.1,2.96,1.39,s>0?'-z':'z')
   deck(6.73*s,-7.33*s,3.14,2.94,2.6)
   prize(6.73*s,-7.33*s);pad(4.13*s,-6.08*s)
  }
  break
 case 'tal': // Two lounge floors, stairways beside the first class bar.
  w=11.28;h=14.5
  for(const s of [-1,1]){
   deck(0,s*10.39,12.52,5.42,1.55)
   deck(0,s*11.68,6.16,2.82,2.65);prize(0,s*11.68);pad(0,s*6.42)
   for(const t of [-1,1]){
    ramp(t*4.65,s*5.99,3.04,3.38,1.55,s>0?'-z':'z')
    post(t*5.65,s*2.52,.94,6.37)
   }
   deck(8.03*s,0,3.44,12.54,1.22)
  }
  break
 case 'yaron': // Bleachers on opposing sidelines.
  w=14.15;h=10.62
  for(const s of [-1,1]){
   deck(s*9.33,0,6.72,12.36,1.18)
   deck(s*11.21,0,2.96,12.36,2.32);prize(s*11,0);pad(s*4.58,0)
   ramp(s*7.85,7.4*s,3.76,2.44,1.18,s>0?'z':'-z')
   for(const t of [-1,1])post(s*4.85,t*4.68,.9,4.8)
   deck(0,s*7.88,6.9,2.36,1.4)
  }
  break
 case 'amir': // A reactor ring: four bridges, a raised core and pads in every gap.
  w=18.8;h=18.8
  deck(0,-13.6,9.6,6.4,1.45);ramp(0,-8.85,4.8,3.1,1.45,'z');deck(0,-15.2,4.8,3.2,2.7);prize(0,-15.1)
  for(const s of [-1,1]){
   deck(s*14.1,0,5.2,12.4,1.4);ramp(s*14.1,8.2,5.2,4,1.4,'z');deck(s*15.6,-2.2,2.2,4.4,2.6);prize(s*15.6,-2.2)
   post(s*6.4,-7.6,1.4,5.85);post(s*6.4,7.6,1.4,5.85);post(s*10.3,12.2,1.2,4.4)
   pad(s*6.6,0);pad(s*10.4,-11.4);pad(s*9.6,8.8)
   // Two towers at the back, for whoever likes the view.
   deck(s*14.9,-14.6,4.6,4.6,2.1);prize(s*14.9,-14.6)
   deck(s*6.6,15,6.2,4.4,1.3);ramp(s*6.6,11.4,3.2,2.8,1.3,'-z')
  }
  break
 case 'yariv': // Four workstations, each with its own approach.
  w=13.85;h=13.65
  for(const s of [-1,1])for(const t of [-1,1]){
   deck(8.12*s,8.12*t,7,6.78,1.34)
   deck(9.68*s,9.64*t,3.88,3.74,2.4)
   post(6.38*s,6.64*t,.95,5.3);prize(9.23*s,9.27*t)
   if(s===t){ramp(8.25*s,3.02*t,3.15,3.42,1.34,t>0?'-z':'z');pad(3.23*s,6*t)}
   else{ramp(2.94*s,8.39*t,3.36,3.2,1.34,s>0?'-x':'x');pad(6*s,3.16*t)}
  }
  break
 }
 return {w,h,x:w-.94,z:h-.94,terrain,pads,prizes}
}
export function top(b,x,z,pad=0){
 if(!b.ax&&!b.az)return b.height
 return Math.max(0,Math.min(b.height,b.height*.5+b.ax*(x-b.x)+b.az*(z-b.z)+pad*(Math.abs(b.ax)+Math.abs(b.az))))
}
export function floorAt(room,x,z,pad=0,limit=Infinity){
 let y=0
 for(const b of room.solids){
  if(!b.solid&&!b.hp)continue
  if(Math.abs(b.x-x)>b.rx+pad||Math.abs(b.z-z)>b.rz+pad)continue
  const height=top(b,x,z,pad)
  if(height<=limit)y=Math.max(y,height)
 }
 return y
}
