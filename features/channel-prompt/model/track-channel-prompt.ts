import { trackEvent } from "@/lib/analytics/gtag";

// Обидва вибори: самі приєднання не скажуть, чи варта плашка місця на екрані.
export const trackChannelJoin = () => trackEvent("telegram_channel_join", { placement: "prompt" });

export const trackChannelPromptClose = () => trackEvent("telegram_channel_prompt_close", {});
