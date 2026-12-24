"use client";

import { usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { floatingLayerClass } from "@/features/floating-layers";
import { useChannelPrompt } from "../hooks/use-channel-prompt";
import { ChannelPromptCard } from "./channel-prompt-card";

/**
 * Запрошення в Telegram-канал — лише там, де людина не вибирає й не купує (правило floating-layers).
 * На комп'ютері — ліворуч унизу: праворуч уже стоїть кнопка контактів.
 */
export const ChannelPrompt = () => {
  const pathname = usePathname();
  const { visible, join, close } = useChannelPrompt();
  const layerClass = floatingLayerClass("channelPrompt", pathname);
  if (!visible || layerClass === null) return null;

  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-3 z-[45] pb-[env(safe-area-inset-bottom)] lg:inset-x-auto lg:bottom-6 lg:left-6 lg:w-[380px]",
        layerClass,
      )}
    >
      <ChannelPromptCard onJoin={join} onClose={close} />
    </div>
  );
};
