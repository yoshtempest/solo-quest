import { cleanupOutdatedCaches, createHandlerBoundToURL, precacheAndRoute } from "workbox-precaching";
import { NavigationRoute, registerRoute } from "workbox-routing";
import { REMINDER_TAG, remindIfNeeded } from "./services/reminder";

// Sem skipWaiting: a versão nova só assume quando o app é fechado,
// para não trocar arquivos no meio de uma luta.
cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);
registerRoute(new NavigationRoute(createHandlerBoundToURL("index.html")));

self.addEventListener("periodicsync", event => {
  if (event.tag === REMINDER_TAG) {
    event.waitUntil(remindIfNeeded(self.registration, { inBackground: true }));
  }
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
