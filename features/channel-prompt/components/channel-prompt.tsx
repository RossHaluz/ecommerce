"use client";

import { usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { hasStickyBottomBar } from "@/lib/routing/has-sticky-bottom-bar";
import { useChannelPrompt } from "../hooks/use-channel-prompt";
import { ChannelPromptCard } from "./channel-prompt-card";

/**
 * Запрошення в Telegram-канал. На комп'ютері — ліворуч унизу: праворуч уже стоїть кнопка контактів.
 * На телефоні не там, де внизу «Купити» / «Підтвердити», і ніде — в оформленні замовлення.
 */
export const ChannelPrompt = () => {
  const pathname = usePathname();
  const { visible, join, close } = useChannelPrompt();
  if (!visible || pathname.includes("/checkout")) return null;

  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-3 z-[45] pb-[env(safe-area-inset-bottom)] lg:inset-x-auto lg:bottom-6 lg:left-6 lg:w-[380px]",
        { "max-lg:hidden": hasStickyBottomBar(pathname) },
      )}
    >
      <ChannelPromptCard onJoin={join} onClose={close} />
    </div>
  );
};
