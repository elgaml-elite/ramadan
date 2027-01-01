/* توبة: مش بنسجّل service worker خالص (الأوفلاين جاي من أصول الـAPK).
   الملف ده موجود بس عشان يلغي أي نسخة قديمة اتسجلت زمان على المتصفح
   ويمسح كل الكاش القديم، فمحدش يعلق على ملفات قديمة. */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys()
      .then(function(keys){ return Promise.all(keys.map(function(k){ return caches.delete(k); })); })
      .then(function(){ return self.registration.unregister(); })
      .then(function(){ return self.clients.claim(); })
      .catch(function(){})
  );
});
