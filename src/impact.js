import {paw} from './paw.js'
// A pair of paw prints on the visor. Keep the centre clear for aiming.
function cuddle(c,age){
 for(const side of [-1,1]){
  const t=(age-(side>0?.072:0))/.52
  if(t<0||t>=1)continue
  c.save();c.globalAlpha=.88*Math.min(1,(1-t)*2.7)
  c.translate(640+side*320,346+side*38+t*t*74)
  c.scale(1280/innerWidth,720/innerHeight)
  const r=Math.min(innerWidth,innerHeight)*(.075+.04*(1-t)**7)
  c.rotate(side*.32)
  paw(c,0,0,r)
  c.fillStyle='#ff8ac0'
  for(let i=0;i<3;i++){
   c.save()
   c.translate((i-1)*r*(1+1.19*t),-r*(1.29+t*1.5+(i%2)*.47))
   c.scale(r*.25,r*.25)
   c.beginPath();c.moveTo(0,1)
   c.bezierCurveTo(-2,-.27,-.54,-1.56,0,-.59)
   c.bezierCurveTo(.54,-1.56,2,-.27,0,1)
   c.fill();c.restore()
  }
  c.restore()
 }
}
// Split from the side where the rim made contact. Only the peripheral
// shards persist, so the next flight stays visible through the centre.
export function drawImpact(g,canvas,stamp){
 if(stamp.hidden===!!g.denied)stamp.hidden=!g.denied
 if(g.denied){
  const label=g.paperStamp?'פג תוקף':'DENIED'
  if(stamp.textContent!==label){
   stamp.textContent=label;stamp.lang=g.paperStamp?'he':'en'
  }
  const t=g.denied/.57
  stamp.style.transform='translate(-50%,-50%) rotate(-13deg) scale('+(.9+.5*t**8)+')'
  stamp.style.opacity=Math.min(.95,3*t)
 }
 const j=g.jesse,hug=j?.mode==='rest'&&j.hug&&j.t*j.duration<.6
 const quiet=!g.impact&&!g.stinger&&!hug
 if(canvas.hidden!==quiet)canvas.hidden=quiet
 if(quiet)return
 const c=canvas.getContext('2d'),k=g.impact/.45,t=1-k
 c.clearRect(0,0,1280,720)
 if(hug)cuddle(c,j.t*j.duration)
 if(g.stinger){
  // Two concentric wedges indicate the world angle of the last hit,
  // including a hit that came from outside the camera frustum.
  const strength=g.stinger/.49,dir=g.enemyBearing-g.p.a
  c.save();c.translate(640,360);c.rotate(dir-1.571)
  c.globalAlpha=Math.min(1,strength*2.7)
  const r=95+24*strength
  c.beginPath();c.arc(0,0,r,-.56,.56);c.lineTo(r+14,0)
  c.closePath();c.fillStyle='#e70b36';c.strokeStyle='#480c24';c.lineWidth=4;c.stroke();c.fill()
  c.beginPath();c.arc(0,0,r-9,-.36,.36);c.strokeStyle='#ff6553';c.lineWidth=4;c.stroke()
  c.restore()
  c.save();c.globalAlpha=Math.min(1,2.4*strength)
  c.textAlign='center';c.lineWidth=6;c.strokeStyle='#36061b';c.fillStyle='#ff675f'
  c.font='italic 38px Impactful'
  const x=552,y=440+36*(1-strength)
  c.strokeText('−'+g.hitScore,x,y);c.fillText('−'+g.hitScore,x,y);c.restore()
 }
 if(!g.impact)return
 c.save()
 c.translate(640+g.thump*164,353)
 const pulse=c.createRadialGradient(0,0,10,0,0,565)
 pulse.addColorStop(0,'#fffef5');pulse.addColorStop(.6,'#fee08c');pulse.addColorStop(1,'#ff5f00')
 c.fillStyle=pulse;c.globalAlpha=.5*k**9;c.fillRect(-840,-520,1680,1040)
 for(let i=0;i<33;i++){
  const a=i*2.4,r=170+Math.sin(9*i)*106+t*296
  c.save();c.rotate(a)
  c.globalAlpha=k*.92
  c.fillStyle=i%3?'#fcf5bf':'#53f5ff'
  c.beginPath();c.moveTo(r,0);c.lineTo(r+69,-13);c.lineTo(r+35,-3);c.lineTo(r+410,14);c.closePath();c.fill()
  c.restore()
 }
 for(let j=0;j<8;j++){
  c.save();c.rotate(j*.79)
  c.globalAlpha=k**.9;c.strokeStyle='#fff6c9';c.lineWidth=2.6
  c.beginPath();c.moveTo(46,0)
  for(let i=1;i<8;i++){
   const x=49+i*69,y=Math.sin(i*4+j)*31
   c.lineTo(x,y)
   if(i%2===1){c.lineTo(x+17,y+40);c.lineTo(x+66,y+53);c.moveTo(x,y)}
  }
  c.stroke();c.restore()
 }
 c.restore()
}
