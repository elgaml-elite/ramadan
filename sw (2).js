/* توبة: service worker بسيط — بيجيب من الشبكة الأول وبيحفظ نسخة للطوارئ.
   موجود عشان أندرويد يسمح بتثبيت التطبيق من المتصفح، وبيشتغل أوفلاين بشكل مبدئي. */
var C = 'tawba-131';
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k !== C; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }).catch(function(){}));
});
self.addEventListener('fetch', function(e){
  var r = e.request;
  if (r.method !== 'GET') return;
  var u; try { u = new URL(r.url); } catch(err) { return; }
  if (u.origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(function(res){
      try { var cp = res.clone(); caches.open(C).then(function(c){ c.put(r, cp); }).catch(function(){}); } catch(err) {}
      return res;
    }).catch(function(){
      return caches.match(r).then(function(m){ return m || caches.match('./index.html'); });
    })
  );
});
