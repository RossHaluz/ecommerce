import { isAutomatedBrowser } from "./is-automated-browser";

export const CLARITY_PROJECT_ID = "zlx9lkq8ft";

const SCRIPT_IDLE_TIMEOUT_MS = 3000;

type ClarityWindow = { clarity?: { (...args: unknown[]): void; q?: unknown[][] } };

let loaded = false;

/**
 * Microsoft Clarity — теплові карти й записи сеансів, щоб бачити, де покупці застрягають.
 * Як і GA, вмикається на першу дію людини й тягне скрипт у простої: швидкість першого екрана важливіша.
 */
export function loadClarity() {
  if (loaded || typeof window === "undefined" || isAutomatedBrowser(navigator)) return;
  loaded = true;

  // Стандартна черга Clarity: виклики до завантаження скрипта не губляться.
  const w = window as unknown as ClarityWindow;
  w.clarity ??= Object.assign((...args: unknown[]) => (w.clarity!.q ??= []).push(args), { q: [] as unknown[][] });

  const append = () => {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`;
    document.head.appendChild(script);
  };
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(append, { timeout: SCRIPT_IDLE_TIMEOUT_MS });
  } else {
    append();
  }
}
