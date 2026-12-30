// Precache the whole release before switching versions. Let existing games finish.
const base = self.registration.scope;
const prefix = 'orbit-break:' + base + ':';
const name = prefix + '53fedbf7b26709';
const files = ['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','maskable-512.png','privacy.html'];
const urls = files.map(file => new URL(file,base).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache = await caches.open(name);
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 for(const url of urls){
   const response=await cache.match(url);
   const content=response.headers.get('content-type')||'';
   if(url.endsWith('.png') && !content.includes('image/png'))throw Error('Missing launcher icon');
   if(url.endsWith('.webmanifest'))await response.json();
   if(url===base && !(await response.text()).includes('id="poster"'))throw Error('Missing Orbit Break');
 }
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith(prefix) && k!==name).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const r=event.request;
 if(r.method!=='GET')return;
 const url=new URL(r.url);url.search='';url.hash='';
 const key=url.href===base+'index.html'?base:url.href;
 if(!urls.includes(key))return;
 event.respondWith(caches.open(name).then(cache=>cache.match(key)).then(res=>res||fetch(r)));
});
