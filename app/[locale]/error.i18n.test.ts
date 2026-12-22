import { describe, expect, it, vi } from "vitest";
import React, { createElement, type ComponentProps } from "react";
import { renderToString } from "react-dom/server";
import { IntlProvider } from "use-intl";
import uk from "@/messages/uk.json";
import ru from "@/messages/ru.json";
import pl from "@/messages/pl.json";
import { clientMessages } from "@/i18n/client-messages";

// next-intl у браузері — це use-intl; беремо його напряму, щоб провайдер і хук були з одного екземпляра модуля.
vi.mock("next-intl", async () => ({ useTranslations: (await import("use-intl")).useTranslations }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("@/i18n/routing", () => ({
  Link: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children),
}));

import ErrorPage from "./error";

// Компоненти зібрані класичним JSX (tsconfig: jsx preserve), тож React має бути глобальним.
(globalThis as { React?: typeof React }).React = React;

/** Так, як браузер отримує переклади: лише клієнтські розділи (clientMessages); бракує ключа — тест падає. */
const renderIn = (locale: string, messages: object) => {
  const provider: ComponentProps<typeof IntlProvider> = {
    locale,
    timeZone: "Europe/Kyiv",
    messages: clientMessages(messages) as never,
    onError: (error) => {
      throw error;
    },
    children: createElement(ErrorPage, { error: new Error("boom"), reset: vi.fn() }),
  };
  return renderToString(createElement(IntlProvider, provider));
};

describe("error page in each language", () => {
  it.each([
    ["uk", uk],
    ["ru", ru],
    ["pl", pl],
  ] as const)("%s: title, text and buttons come from that catalog", (locale, messages) => {
    const html = renderIn(locale, messages);
    const m = messages as unknown as { errorPage: Record<string, string>; common: Record<string, string> };

    for (const value of [m.errorPage.title, m.errorPage.text, m.errorPage.home, m.errorPage.catalog, m.common.retry]) {
      // React пише апостроф («зв'язку») в HTML як &#x27;.
      expect(html).toContain(value.replaceAll("'", "&#x27;"));
    }
  });
});
