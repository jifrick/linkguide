/* All code, artwork and audio files are local. No network API dependencies. */
importScripts('./asset-manifest.js');
const CACHE=LinkGuideAssets.cacheName,ASSETS=LinkGuideAssets.files;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k.startsWith('linkguide-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
async function fromCacheOrNetwork(request) {
 const hit=await caches.match(request);
 if(hit){
   // iOS and other browsers can request MP3 byte ranges, including when offline.
   const range=request.headers.get('Range');
   if(range&&new URL(request.url).pathname.endsWith('.mp3')){
     const match=/^bytes=(\d*)-(\d*)$/.exec(range);
     const blob=await hit.blob(), size=blob.size;
     if(!match||(!match[1]&&!match[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
     let start,end;
     if(!match[1]){const n=Number(match[2]);start=Math.max(0,size-n);end=size-1;}
     else{start=Number(match[1]);end=match[2]?Math.min(Number(match[2]),size-1):size-1;}
     if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=size||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
     return new Response(blob.slice(start,end+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'audio/mpeg','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+size,'Accept-Ranges':'bytes'}});
   }
   return hit;
 }
 try{return await fetch(request)}catch{return request.mode==='navigate'?(await caches.match('./index.html')||Response.error()):Response.error();}
}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;const url=new URL(e.request.url);if(url.pathname.endsWith('/sw.js'))return;e.respondWith(fromCacheOrNetwork(e.request));});
