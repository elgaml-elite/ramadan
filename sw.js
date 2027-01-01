var C='sakina-v2';
var F=['./','./index.html','./app.css','./app.js','./js/prayer.js','./manifest.webmanifest',
'./fonts/Amiri-Regular.ttf','./fonts/Amiri-Bold.ttf','./data/messages.js','./data/quran.js',
'./img/d4iftar.jpg','./img/d4welcome.jpg','./img/d4quran.jpg'];
self.addEventListener('install',function(e){ e.waitUntil(caches.open(C).then(function(c){return c.addAll(F);}).then(function(){return self.skipWaiting();})); });
self.addEventListener('activate',function(e){ e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);})); }).then(function(){return self.clients.claim();})); });
self.addEventListener('fetch',function(e){ e.respondWith(caches.match(e.request).then(function(r){ return r||fetch(e.request); })); });
