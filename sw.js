self.addEventListener('install', event => {
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    clients.claim();
});

// מאזין לבקשות שנכנסות לאפליקציה (כמו פעולת שיתוף מהטלפון)
self.addEventListener('fetch', event => {
    // מזהה שמדובר בשיתוף קובץ מתוך אנדרואיד (בקשת POST ל-index.html)
    if (event.request.method === 'POST' && event.request.url.includes('index.html')) {
        event.respondWith((async () => {
            const formData = await event.request.formData();
            const file = formData.get('file'); // תופס את קובץ ה-ZIP
            
            // שומר את הקובץ בזיכרון המטמון הזמני של הדפדפן
            const cache = await caches.open('shared-file-cache');
            await cache.put('/shared-file', new Response(file));
            
            // מפנה את המשתמש לעמוד הראשי (GET רגיל) כדי לעקוף את חסימת ה-POST ב-GitHub
            return Response.redirect('./index.html', 303);
        })());
    }
});