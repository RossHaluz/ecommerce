"use client";

import { usePushPrompt } from "../hooks/use-push-prompt";

/** No markup of its own: the window is the browser's, the notifications come from the service worker. */
export const PushPrompt = () => {
  usePushPrompt();
  return null;
};
