import { fetchPushPublicKey, savePushSubscription } from "../api/push-api";
import { vapidKeyBytes } from "../model/vapid-key";

const WORKER_URL = "/push-sw.js";

/** iPhone has it only for a site added to the Home Screen; old browsers not at all. */
export const isPushSupported = () =>
  typeof window !== "undefined" && "Notification" in window && "serviceWorker" in navigator && "PushManager" in window;

/** Makes sure this browser is subscribed and the API knows it; a browser already subscribed is not sent again. */
export async function ensurePushSubscription(locale: string): Promise<void> {
  const registration = await navigator.serviceWorker.register(WORKER_URL);
  await navigator.serviceWorker.ready;
  if (await registration.pushManager.getSubscription()) return;
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: vapidKeyBytes(await fetchPushPublicKey()),
  });
  await savePushSubscription(subscription, locale);
}
