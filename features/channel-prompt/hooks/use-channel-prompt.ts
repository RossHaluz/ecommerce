"use client";

import { useEffect, useState } from "react";
import { usePathname } from "@/i18n/routing";
import { isPromptDue, parsePromptMemory, type PromptMemory } from "../model/channel-prompt";
import { trackChannelJoin, trackChannelPromptClose } from "../model/track-channel-prompt";

const STORAGE_KEY = "telegramChannelPrompt";
// Не одразу: людина спершу роздивляється, а миттєве вікно закривають не читаючи.
const SHOW_AFTER_MS = 20_000;

const readMemory = (): PromptMemory => {
  try {
    return parsePromptMemory(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
};

const remember = (memory: Exclude<PromptMemory, null>) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memory));
  } catch {
    // Приватний режим: плашка просто з'явиться на наступному візиті.
  }
};

/** Чи показувати плашку каналу зараз і що роблять її кнопки. З'являється через 20 с або на другій сторінці. */
export const useChannelPrompt = () => {
  const pathname = usePathname();
  const [firstPath] = useState(pathname);
  const [due, setDue] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => setDue(isPromptDue(readMemory(), Date.now())), []);

  useEffect(() => {
    if (!due) return;
    const timer = window.setTimeout(() => setReady(true), SHOW_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [due]);

  useEffect(() => {
    if (pathname !== firstPath) setReady(true);
  }, [pathname, firstPath]);

  const settle = (memory: Exclude<PromptMemory, null>, track: () => void) => {
    remember(memory);
    setDue(false);
    track();
  };

  return {
    visible: due && ready,
    join: () => settle({ joined: true }, trackChannelJoin),
    close: () => settle({ dismissedAt: Date.now() }, trackChannelPromptClose),
  };
};
