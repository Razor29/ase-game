import {build} from 'esbuild'
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
await build({entryPoints:['src/arcade.js'],bundle:true,format:'esm',minify:true,outfile:'arcade.js'})
const assets=['index.html','manifest.webmanifest','style.css','arcade.js',...['assets','gifs'].flatMap(dir=>readdirSync(dir).filter(f=>!f.startsWith('.')).map(f=>dir+'/'+f))]
const hash=createHash('sha256')
for(const f of assets)hash.update(f).update(readFileSync(f))
const version=hash.digest('hex').slice(0,16)
writeFileSync('sw.js',`const id="ase-office-${version}";
const files=${JSON.stringify(assets)};
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(id);
 await cache.addAll(files.map(path=>new Request(path,{cache:"reload"})));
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
 if(!files.includes(local))return;
 event.respondWith(caches.open(id).then(cache=>cache.match(local)).then(response=>response||fetch(event.request)));
});
`)
