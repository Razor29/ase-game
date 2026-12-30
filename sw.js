const id="ase-office-adfe15ffdd440fff";
const files=["index.html","manifest.webmanifest","style.css","arcade.js","assets/act-amir.webp","assets/act-michael.webp","assets/act-sean.webp","assets/act-tal.webp","assets/act-yariv.webp","assets/act-yaron.webp","assets/act-yehuda.webp","assets/amir-voice.mp3","assets/amp.webp","assets/anton.woff2","assets/arena0.webp","assets/arena1.webp","assets/arena2.webp","assets/arena3.webp","assets/band.webp","assets/barlow-condensed.woff2","assets/bike.webp","assets/blam.mp3","assets/bottle.mp3","assets/callgal.webp","assets/cans.webp","assets/case9.webp","assets/cases.webp","assets/chair.webp","assets/cola.webp","assets/cooler.webp","assets/crash.mp3","assets/crashkit.mp3","assets/cruiser.webp","assets/daniel.webp","assets/doors.webp","assets/elad.webp","assets/enter-amir.webp","assets/enter-daniel.webp","assets/enter-elad.webp","assets/enter-gal.webp","assets/enter-michael.webp","assets/enter-sean.webp","assets/enter-tal.webp","assets/enter-yariv.webp","assets/enter-yaron.webp","assets/enter-yehuda.webp","assets/ev.webp","assets/fling.webp","assets/fx.webp","assets/gags.webp","assets/gal.webp","assets/heel.webp","assets/hen.mp3","assets/ibm-plex-mono.woff2","assets/icon.png","assets/jesse.mp3","assets/jesse.webp","assets/jesse512.png","assets/kit.mp3","assets/level-amir.webp","assets/level-daniel.webp","assets/level-elad.webp","assets/level-gal.webp","assets/level-michael.webp","assets/level-sean.webp","assets/level-tal.webp","assets/level-yariv.webp","assets/level-yaron.webp","assets/level-yehuda.webp","assets/loot.webp","assets/michael.webp","assets/miluim.webp","assets/modes.webp","assets/orbit.mp3","assets/overage.mp3","assets/paddle.mp3","assets/perfect.mp3","assets/pew.mp3","assets/planet.webp","assets/rack.mp3","assets/recoilA.webp","assets/recoilB.webp","assets/recoilC.webp","assets/recoilD.webp","assets/recoilE.webp","assets/recoilF.webp","assets/reserve.webp","assets/rides.webp","assets/riff.mp3","assets/room09.webp","assets/royal.mp3","assets/rubik.woff2","assets/rumble.webp","assets/run-amir.webp","assets/run-daniel.webp","assets/run-elad.webp","assets/run-gal.webp","assets/run-jesse.webp","assets/run-michael.webp","assets/run-sean.webp","assets/run-tal.webp","assets/run-yariv.webp","assets/run-yaron.webp","assets/run-yehuda.webp","assets/sasson.webp","assets/score-amir.mp3","assets/score-cantina.mp3","assets/score-crawl.mp3","assets/score-daniel.mp3","assets/score-elad.mp3","assets/score-menu.mp3","assets/score-michael.mp3","assets/score-sean.mp3","assets/score-tal.mp3","assets/score-yaron.mp3","assets/score-yehuda.mp3","assets/sean.webp","assets/sets.webp","assets/shots.webp","assets/show-elad.webp","assets/show-gal.webp","assets/side0.webp","assets/side1.webp","assets/side2.webp","assets/stampgal.webp","assets/standup.mp3","assets/station.webp","assets/tal.webp","assets/tlv.webp","assets/toast.mp3","assets/upgrade.mp3","assets/yariv.webp","assets/yaron.webp","assets/yehuda.webp","gifs/amir-ko.gif","gifs/amir.gif","gifs/daniel-ko.gif","gifs/daniel.gif","gifs/elad-ko.gif","gifs/elad.gif","gifs/gal-ko.gif","gifs/gal.gif","gifs/jesse.gif","gifs/michael-ko.gif","gifs/michael.gif","gifs/sean-ko.gif","gifs/sean.gif","gifs/tal-ko.gif","gifs/tal.gif","gifs/yariv-ko.gif","gifs/yariv.gif","gifs/yaron-ko.gif","gifs/yaron.gif","gifs/yehuda-ko.gif","gifs/yehuda.gif"];
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(id);
 const queue=files.slice();
 async function worker(){
  while(queue.length){
   const path=queue.shift();
   for(let i=0;i<3;i++){
    try{
     await cache.add(new Request(path,{cache:"reload"}));
     break;
    }catch(err){
     if(i===2)throw err;
     await new Promise(resolve=>setTimeout(resolve,500*(i+1)));
    }
   }
  }
 }
 await Promise.all(Array.from({length:4},worker));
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
