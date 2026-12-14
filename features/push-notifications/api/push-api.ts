const PUSH_API = `${process.env.BACKEND_URL}/api/push`;

export async function fetchPushPublicKey(): Promise<string> {
  const response = await fetch(`${PUSH_API}/public-key`);
  if (!response.ok) throw new Error(`push public key: ${response.status}`);
  return ((await response.json()) as { publicKey: string }).publicKey;
}

/** Guests too: «нові надходження» need no account, only this browser's subscription and the site language. */
export async function savePushSubscription(subscription: PushSubscription, locale: string): Promise<void> {
  const response = await fetch(`${PUSH_API}/subscriptions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subscription: subscription.toJSON(), locale }),
  });
  if (!response.ok) throw new Error(`push subscribe: ${response.status}`);
}
