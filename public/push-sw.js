// Shows the API's «нові надходження» notification; a click opens the page it names, on this site only.
const SITE = self.location.origin;

self.addEventListener("push", (event) => {
  let message = {};
  try {
    message = event.data ? event.data.json() : {};
  } catch {
    // Not ours to read: still show something, a push without a notification upsets the browser.
  }
  event.waitUntil(
    self.registration.showNotification(message.title || "Audiparts", {
      body: message.body || "",
      tag: "new-parts",
      data: { url: message.url || SITE },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = String(event.notification.data?.url || "");
  event.waitUntil(self.clients.openWindow(url.startsWith(`${SITE}/`) ? url : `${SITE}/`));
});
