import {build} from 'esbuild'
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
await build({entryPoints:['src/arcade.js'],bundle:true,format:'esm',minify:true,outfile:'arcade.js'})
const unused=new Set(['cover.webp','rumble.webp','copier.webp','invite.webp','toastbot.webp','monitor.webp','walls.webp','gun.webp','launcher.webp'])
const assets=['index.html','manifest.webmanifest','style.css','arcade.js',...['assets','gifs'].flatMap(dir=>readdirSync(dir).filter(f=>!f.startsWith('.')&&!unused.has(f)).map(f=>dir+'/'+f))]
const print=data=>createHash('sha256').update(data).digest('hex').slice(0,16)
const files=Object.fromEntries(assets.map(f=>[f,print(readFileSync(f))]))
const version=print(JSON.stringify(files))
// Every file comes with its fingerprint. An update only downloads what changed,
// and the first visit does not download everything a second time.
writeFileSync('sw.js',`const id="ase-office-${version}";
const files=${JSON.stringify(files)};
async function right(response,print){
 if(!response||!response.ok)return;
 const copy=response.clone(),sum=new Uint8Array(await crypto.subtle.digest("SHA-256",await response.arrayBuffer()));
 if([...sum.slice(0,8)].map(b=>b.toString(16).padStart(2,"0")).join("")===print)return copy;
}
async function find(path,print){
 for(const key of await caches.keys())if(key.startsWith("ase-office-")&&key!==id){
  const kept=await right(await (await caches.open(key)).match(path),print);
  if(kept)return kept;
 }
 for(let i=0;i<4;i++){
  try{
   const fresh=await right(await fetch(new Request(path,{cache:i?"reload":"default"})),print);
   if(fresh)return fresh;
  }catch{}
  if(i)await new Promise(resolve=>setTimeout(resolve,500*i));
 }
 throw new Error("Not delivered: "+path);
}
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(id);
 const queue=Object.keys(files);
 async function worker(){
  while(queue.length){
   const path=queue.shift();
   if(!await cache.match(path))await cache.put(path,await find(path,files[path]));
  }
 }
 await Promise.all(Array.from({length:3},worker));
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(let key of await caches.keys())if(key.startsWith("ase-office-")&&key!==id)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 const url=new URL(event.request.url),base=self.registration.scope;
 if(event.request.method!=="GET"||!url.href.startsWith(base))return;
 const local=url.href.slice(base.length).split("?")[0]||"index.html";
 if(!Object.hasOwn(files,local))return;
 event.respondWith(caches.open(id).then(cache=>cache.match(local)).then(response=>response||fetch(event.request)));
});
`)
