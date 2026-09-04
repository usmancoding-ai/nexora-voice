// public/firebase-messaging-sw.js

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(clients.claim()));

// جب نوٹیفکیشن آئے تو اسکرین پر پاپ اپ دکھانا
self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { notification: { title: "Nexora Voice", body: event.data.text() } };
  }

  const title = data.notification?.title || data.title || "Nexora Voice Update";
  const options = {
    body: data.notification?.body || data.body || "New update available!",
    icon: "/favicon.svg",
    badge: "/favicon.svg",
    data: { url: "/" }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

// نوٹیفکیشن پر کلک کرنے پر ویب سائٹ کھولنا
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window" }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === "/" && "focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("/");
    })
  );
});