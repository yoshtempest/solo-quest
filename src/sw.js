import { cleanupOutdatedCaches, createHandlerBoundToURL, precacheAndRoute } from "workbox-precaching";
import { NavigationRoute, registerRoute } from "workbox-routing";
import { readReminder, REMINDER_TAG, remindIfNeeded, showReminder } from "./services/reminder";

// A versão nova só assume quando o app é fechado ou o jogador aceita atualizar,
// para não trocar arquivos no meio de uma luta.
self.addEventListener("message", event => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});
cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);
registerRoute(new NavigationRoute(createHandlerBoundToURL("index.html")));

self.addEventListener("periodicsync", event => {
  if (event.tag === REMINDER_TAG) {
    event.waitUntil(remindIfNeeded(self.registration, { inBackground: true }));
  }
});

self.addEventListener("push", event => {
  event.waitUntil(readReminder().then(reminder => showReminder(self.registration, reminder)));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(openGame(event.notification.data?.url ?? self.registration.scope));
});

async function openGame(url) {
  const [client] = await self.clients.matchAll({ type: "window" });
  if (!client) return self.clients.openWindow(url);
  await client.focus();
  return client.navigate(url);
}
