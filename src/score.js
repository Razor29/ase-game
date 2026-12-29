// The first and last levels keep the original campaign tracks.
export function trackFor(boss){
 return boss==='gal'?'standup':boss==='yariv'?'overage':'score-'+boss
}

// Only the current request can start audio, even if an earlier level's
// download completes after a pause, retry or change of arena.
export class Score{
 constructor(ctx,bus,load){
  this.ctx=ctx;this.bus=bus;this.load=load
 }
 play(boss,phase,volume,owner){
  const name=trackFor(boss)
  if(this.current&&this.request?.owner===owner&&this.request.phase===phase){
   this.request.volume=volume
   this.current?.gain.gain.setTargetAtTime(volume,this.ctx.currentTime,.03)
   return
  }
  this.stop()
  const req=this.request={name,phase,volume,owner}
  const start=(buffer,actual)=>{
   if(!buffer||req!==this.request)return
   if(this.current&&actual!==name)return
   this.fade()
   const ctx=this.ctx,source=ctx.createBufferSource(),gain=ctx.createGain()
   const rate=phase?1.065:1
   source.buffer=buffer;source.loop=true;source.playbackRate.value=rate
   source.connect(gain).connect(this.bus)
   const time=ctx.currentTime
   gain.gain.value=0;gain.gain.linearRampToValueAtTime(req.volume,time+.06)
   const saved=this.saved
   const offset=saved?.owner===owner&&saved.phase===phase&&saved.name===actual
    ?saved.offset:phase?buffer.duration/2:0
   source.start(time,offset)
   this.current={owner,phase,source,gain,name:actual,time,offset,rate}
  }
  const fallback=()=>{
   if(this.request===req&&!this.current){
    const backup=name==='standup'?'overage':'standup'
    this.load(backup).then(b=>start(b,backup))
   }
  }
  // Avoid a silent fight on slow connections. Give the level's own track
  // priority, then crossfade to it when the download catches up.
  this.timer=setTimeout(fallback,750)
  this.load(name).then(buffer=>{
   if(req!==this.request)return
   clearTimeout(this.timer)
   if(buffer)start(buffer,name)
   else fallback()
  })
 }
 fade(){
  const cur=this.current
  if(!cur)return
  const now=this.ctx.currentTime,gain=cur.gain.gain
  this.saved={owner:cur.owner,phase:cur.phase,name:cur.name,
   offset:(cur.offset+(now-cur.time)*cur.rate)%cur.source.buffer.duration}
  gain.cancelScheduledValues(now);gain.setTargetAtTime(0,now,.012)
  cur.source.stop(now+.065)
  this.current=null
 }
 stop(){
  clearTimeout(this.timer)
  this.request=null
  this.fade()
 }
}
