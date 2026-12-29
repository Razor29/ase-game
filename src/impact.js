// Split from the side where the rim made contact. Only the peripheral
// shards persist, so the next flight stays visible through the centre.
export function drawImpact(g,canvas,stamp){
 stamp.hidden=!g.denied
 if(g.denied){
  const t=g.denied/.57
  stamp.style.transform='translate(-50%,-50%) rotate(-13deg) scale('+(.9+.5*t**8)+')'
  stamp.style.opacity=Math.min(.95,3*t)
 }
 canvas.hidden=!g.impact
 if(canvas.hidden)return
 const c=canvas.getContext('2d'),k=g.impact/.45,t=1-k
 c.clearRect(0,0,1280,720)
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
