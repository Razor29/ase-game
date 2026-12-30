// The high-score board everybody shares: a free Supabase project, set up by
// leaderboard.sql. Both of these are meant to be public. No address, no
// board: the game then never mentions it and never calls anyone.
export const address='https://vukesdavljaonykqneum.supabase.co'
export const publicKey='sb_publishable_ekxerjKE5cgZyl2MsF4HYA_XtYn0rHA'
export const tabs={campaign:'Campaign',overtime:'Overtime',inbox:'Inbox Zero',daily:'Today'}
export const shown=25
const valid=/^(campaign|overtime|inbox|daily-\d{1,5})$/
// Letters of any alphabet, digits, and a little punctuation. Never markup.
export const cleanName=s=>String(s??'').normalize('NFC').replace(/[^\p{L}\p{M}\p{N} ._!?-]/gu,'').replace(/\s+/g,' ').trim().slice(0,14).trim()
export const escape=s=>String(s).replace(/[&<>"'`]/g,c=>'&#'+c.charCodeAt(0)+';')
// The only two kinds of key that belong in a web page. Anything else, such as
// a secret key pasted by mistake, keeps the board off.
export function isPublic(key){
 if(/^sb_publishable_\w+/.test(key))return true
 try{return JSON.parse(atob(key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role==='anon'}catch{return false}
}
export function newSecret(){
 const b=crypto.getRandomValues(new Uint8Array(24));return Array.from(b,n=>'abcdefghijklmnopqrstuvwxyz012345'[n%32]).join('')
}
export class Board{
 constructor({url=address,key=publicKey,read,store,ask=(...a)=>fetch(...a)}){
  Object.assign(this,{url:url.replace(/\/+$/,''),key,read,store,ask})
 }
 get on(){return /^https?:/.test(this.url)&&isPublic(this.key)}
 get name(){return cleanName(this.read('name',''))}
 set name(n){this.store('name',cleanName(n))}
 // Proves a score is yours next time. It stays in this browser, and the
 // database keeps only its fingerprint.
 get secret(){
  let s=this.read('player',null)
  if(!/^[a-z0-9]{24}$/.test(s||''))this.store('player',s=newSecret())
  return s
 }
 async call(name,args){
  const quit=new AbortController(),timer=setTimeout(()=>quit.abort(),6500)
  try{
   const r=await this.ask(this.url+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:this.key,'content-type':'application/json'},body:JSON.stringify(args),signal:quit.signal,credentials:'omit',referrerPolicy:'no-referrer'})
   return {ok:r.ok,status:r.status,data:r.ok?await r.json():null}
  }finally{clearTimeout(timer)}
 }
 // Whatever comes back was typed by a stranger. Keep only what fits.
 async top(which){
  if(!valid.test(which))throw Error('No such board')
  const {ok,status,data}=await this.call('top_scores',{which,secret:this.secret})
  if(!ok||!Array.isArray(data))throw Error('Board answered '+status)
  return data.map(e=>({name:cleanName(e?.name),score:Math.floor(+e?.score),detail:String(e?.detail??'').slice(0,28),mine:e?.mine===true}))
   .filter(e=>e.name.length>1&&e.score>0&&Number.isFinite(e.score)).sort((a,b)=>b.score-a.score).slice(0,shown)
 }
 // Only your best counts. A score waits here until the board has really
 // answered, so a sleeping database or bad Wi-Fi loses nothing.
 async post(which,score,detail=''){
  score=Math.floor(score)
  if(!this.on||!valid.test(which)||!(score>0)||this.name.length<2)return null
  const waiting=()=>this.read('unsent',{}),keep=v=>{const all={...waiting()};if(v)all[which]=v;else delete all[which];this.store('unsent',all)}
  if(!(waiting()[which]?.score>=score))keep({score,detail})
  const r=await this.call('post_score',{which,secret:this.secret,nick:this.name,points:score,note:String(detail).slice(0,28)})
  // 400 means the database read it and said no. Asking again will not help.
  if(!r.ok&&r.status!==400)throw Error('Board answered '+r.status)
  keep(null)
  const list=await this.top(which),at=list.findIndex(e=>e.mine)
  return {rank:at+1,best:at<0?null:list[at].score,posted:r.data===true,list}
 }
 // Scores from the train, the elevator and the office Wi-Fi.
 async catchUp(){
  if(!this.on||this.name.length<2)return
  for(const [which,{score,detail}] of Object.entries(this.read('unsent',{})))try{await this.post(which,score,detail)}catch{return}
 }
}
