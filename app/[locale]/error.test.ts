import { describe, expect, it, vi } from "vitest";
import React, { createElement } from "react";
import { renderToString } from "react-dom/server";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("next-intl", () => ({ useTranslations: (ns: string) => (key: string) => `${ns}.${key}` }));
vi.mock("@/i18n/routing", () => ({
  Link: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children),
}));

import ErrorPage from "./error";

// Компоненти зібрані класичним JSX (tsconfig: jsx preserve), тож React має бути глобальним.
(globalThis as { React?: typeof React }).React = React;

const render = () =>
  renderToString(
    createElement(ErrorPage, {
      error: new TypeError("Cannot read properties of undefined (reading 'pages')"),
      reset: vi.fn(),
    }),
  );

describe("error page", () => {
  it("never shows the exception text to the buyer", () => {
    const html = render();

    expect(html).not.toContain("Something went wrong");
    expect(html).not.toContain("Cannot read properties");
  });

  it("leads somewhere: home and the catalog", () => {
    const html = render();

    expect(html).toContain('href="/"');
    expect(html).toContain('href="/categories"');
  });
});
