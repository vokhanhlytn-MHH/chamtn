/* Giữ trang app trên máy: mất mạng vẫn mở được app (dữ liệu chấm gửi sau) */
var BO_NHO = 'chamtn-3cc17ab3';
var TEP = ['./', 'index.html', 'cau-hinh.js', 'jsQR.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(BO_NHO).then(function (c) { return c.addAll(TEP); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== BO_NHO; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return; // gọi máy chủ: để nguyên
  // có mạng: lấy bản mới và cập nhật; mất mạng: dùng bản đã lưu
  e.respondWith(fetch(e.request).then(function (r) {
    var b = r.clone(); caches.open(BO_NHO).then(function (c) { c.put(e.request, b); });
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('index.html'); }); }));
});
