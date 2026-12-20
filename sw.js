/* Mes dépenses — fonctionnement hors ligne et documents stockés dans le téléphone */
var V='md-imp-20261220c',SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL)}).then(function(){if(!self.registration.active)return self.skipWaiting()}))});
self.addEventListener('message',function(e){if(e.data==='skip')self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V&&x.indexOf('md-')===0}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
function idbGet(id){return new Promise(function(res){var r=indexedDB.open('depenses-fichiers',1);r.onupgradeneeded=function(){r.result.createObjectStore('f')};r.onerror=function(){res(null)};r.onsuccess=function(){try{var g=r.result.transaction('f','readonly').objectStore('f').get(id);g.onsuccess=function(){res(g.result||null)};g.onerror=function(){res(null)}}catch(x){res(null)}}})}
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET')return;
  var i=u.pathname.indexOf('/_blob/');
  if(u.origin===location.origin&&i>=0){var id=decodeURIComponent(u.pathname.slice(i+7));e.respondWith(idbGet(id).then(function(r){return r?new Response(r.blob,{headers:{'Content-Type':r.type||'application/octet-stream'}}):new Response('',{status:404})}));return}
  if(u.origin===location.origin){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(c){var f=fetch(e.request).then(function(r){if(r&&r.ok){var cl=r.clone();caches.open(V).then(function(ca){ca.put(e.request,cl)})}return r}).catch(function(){return c||caches.match('./index.html')});return c||f}));return}
  if(/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com/.test(u.host)){e.respondWith(caches.match(e.request).then(function(c){return c||fetch(e.request).then(function(r){if(r&&(r.ok||r.type==='opaque')){var cl=r.clone();caches.open(V).then(function(ca){ca.put(e.request,cl)})}return r})}))}
});
