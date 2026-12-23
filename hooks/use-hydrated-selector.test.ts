import { describe, expect, it } from "vitest";
import { createElement, type ComponentProps } from "react";
import { renderToString } from "react-dom/server";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { setCurrentCustomizer } from "@/redux/customizer/slice";
import { selectCurrentCustomizer } from "@/redux/customizer/selectors";
import { useHydratedSelector } from "./use-hydrated-selector";

const Layout = () => createElement("p", null, useHydratedSelector(selectCurrentCustomizer));

describe("useHydratedSelector", () => {
  it("renders the initial state into HTML even when the store already holds the visitor's choice", () => {
    store.dispatch(setCurrentCustomizer("list"));

    // Типи Provider вимагають children у пропсах, а eslint забороняє передавати їх літералом.
    const provider: ComponentProps<typeof Provider> = { store, children: createElement(Layout) };
    const html = renderToString(createElement(Provider, provider));

    expect(html).toBe("<p>grid</p>");
    expect(selectCurrentCustomizer(store.getState())).toBe("list");
  });
});
