// The first and last levels keep the original campaign tracks. The screens
// between fights have their own: menu, cantina and crawl.
export function trackFor(boss){
 return boss==='gal'?'standup':boss==='yariv'?'overage':'score-'+boss
}
const screens={home:'menu',choose:'menu',review:'menu',crawl:'crawl',modes:'cantina',pairs:'cantina',custom:'cantina',perks:'cantina'}
export function screenTrack(key){return screens[key]||(key.startsWith('victory')?'menu':key.startsWith('loss')?'cantina':'')}

// Only the current request can start audio, even if an earlier level's
// download completes after a pause, retry or change of arena.
export class Score{
 constructor(ctx,bus,load){
  this.ctx=ctx;this.bus=bus;this.load=load
 }
 // `since` is for music that belongs to a picture: it plays once, and a slow
 // download joins in at the right bar instead of starting late.
 play(boss,phase,volume,owner,{since=null,backup=true}={}){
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
   const late=since===null?0:ctx.currentTime-since
   if(late>buffer.duration-1)return
   source.buffer=buffer;source.loop=since===null;source.playbackRate.value=rate
   source.connect(gain).connect(this.bus)
   const time=ctx.currentTime
   gain.gain.value=0;gain.gain.linearRampToValueAtTime(req.volume,time+.06)
   const saved=this.saved
   const offset=since!==null?late:saved?.owner===owner&&saved.phase===phase&&saved.name===actual
    ?saved.offset:phase?buffer.duration/2:0
   source.start(time,offset)
   this.current={owner,phase,source,gain,name:actual,time,offset,rate}
  }
  const fallback=()=>{
   if(backup&&this.request===req&&!this.current){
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
 // Step back while somebody is talking.
 duck(seconds){
  const gain=this.current?.gain.gain,now=this.ctx.currentTime
  if(!gain)return
  gain.cancelScheduledValues(now);gain.setTargetAtTime(this.request.volume*.4,now,.05);gain.setTargetAtTime(this.request.volume,now+seconds,.3)
 }
 stop(){
  clearTimeout(this.timer)
  this.request=null
  this.fade()
 }
}
