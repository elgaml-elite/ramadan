var C='tawba-v7';
var F=['./','./index.html','./app.css','./app.js','./js/prayer.js','./js/glass.js','./js/mushaf.js','./data/sins.js','./data/occasions.js','./manifest.webmanifest',
'./fonts/Amiri-Regular.ttf','./fonts/Amiri-Bold.ttf','./data/messages.js','./data/quran.js',
'./img/icon-192.png','./img/icon-512.png','./img/d4iftar.jpg','./img/d4welcome.jpg','./img/d4quran.jpg'];
self.addEventListener('install',function(e){ e.waitUntil(caches.open(C).then(function(c){return c.addAll(F);}).then(function(){return self.skipWaiting();})); });
self.addEventListener('activate',function(e){ e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);})); }).then(function(){return self.clients.claim();})); });
self.addEventListener('fetch',function(e){ e.respondWith(caches.match(e.request).then(function(r){ return r||fetch(e.request); })); });
