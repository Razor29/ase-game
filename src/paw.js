// One symbol for Jesse's radar marker, landing circle and countdown.
export function paw(c,x,y,r){
 c.save();c.translate(x,y);c.scale(r,r)
 c.beginPath();c.arc(0,0,.96,0,Math.PI*2)
 c.fillStyle='#ce115bc9';c.fill()
 c.strokeStyle='#ffebfd';c.lineWidth=.065;c.stroke()
 c.fillStyle='#fff'
 for(const s of [-1,1]){
  c.beginPath();c.ellipse(.2*s,-.45,.144,.215,.16*s,0,2*Math.PI);c.fill()
  c.beginPath();c.ellipse(.53*s,-.21,.136,.19,.53*s,0,2*Math.PI);c.fill()
 }
 c.beginPath();c.moveTo(0,-.12)
 c.bezierCurveTo(-.26,-.12,-.62,.36,-.44,.53)
 c.bezierCurveTo(-.31,.68,-.12,.53,0,.53)
 c.bezierCurveTo(.12,.53,.31,.68,.44,.53)
 c.bezierCurveTo(.62,.36,.26,-.12,0,-.12)
 c.fill();c.restore()
}
