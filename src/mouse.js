// Relative input only. A desktop cursor can warp when the browser grabs it,
// or emit a monitor-sized displacement between two ordinary mouse reports.
// Ignore isolated warps and bound an entire frame without carrying a backlog.
export class MouseLook{
 constructor(){this.reset()}
 reset(){
  this.first=true
  this.dx=this.dy=0
 }
 move(x,y){
  const limit=this.first?112:224
  this.first=false
  if(!Number.isFinite(x)||!Number.isFinite(y)||Math.hypot(x,y)>limit)return
  this.dx+=x;this.dy+=y
 }
 flush(input,sensitivity){
  const yaw=this.dx*.00238*sensitivity,pitch=this.dy*.00165*sensitivity
  const scale=Math.max(1,Math.hypot(yaw,pitch)/.45)
  input.mx+=yaw/scale;input.my+=pitch/scale
  this.dx=this.dy=0
 }
}
