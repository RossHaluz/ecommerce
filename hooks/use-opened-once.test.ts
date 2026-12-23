import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { useOpenedOnce } from "./use-opened-once";

const Probe = ({ open }: { open: boolean }) => createElement("p", null, String(useOpenedOnce(open)));

describe("useOpenedOnce", () => {
  it("keeps a closed, never-opened sheet out of the page", () => {
    expect(renderToString(createElement(Probe, { open: false }))).toBe("<p>false</p>");
  });

  it("mounts the sheet as soon as it opens", () => {
    expect(renderToString(createElement(Probe, { open: true }))).toBe("<p>true</p>");
  });
});
