// Shark Chase service worker for the "has moved" page (REL-21). It replaces the old app's worker: on activate it
// deletes the old app's saved copies, so a phone that had the app installed opens this page instead.
const VERSION='__VERSION__',APPVER=__APPVER__;   // APPVER: higher than the old app's, so an open old app shows "New version ready" (REL-19)
const CORE=['./','./index.html','./manifest.webmanifest','./icons/favicon-32.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).pathname.endsWith('/sw.js'))return;
  // every page address (old bookmarks too) gets this page: the network first, the saved copy offline
  if(r.mode==='navigate'){e.respondWith(fetch('./index.html',{cache:'no-store'}).then(res=>{const copy=res.clone();caches.open(VERSION).then(c=>c.put('./index.html',copy));return res}).catch(()=>caches.match('./index.html')));return}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r)))});
