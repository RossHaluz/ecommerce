import { describe, expect, it } from "vitest";
import { modelLineLinks } from "./model-line-links";

const label = (line: string) => `Усі запчастини ${line}`;

describe("modelLineLinks", () => {
  it("links a line page to each of its generations", () => {
    const links = modelLineLinks(
      {
        name: "Q7",
        generations: [
          { name: "Q7 4L 2005-2010", modelName: "q7-4l-2005-2010" },
          { name: "Q7 4M 2015-2019", modelName: "q7-4m-2015-2019" },
        ],
        family: null,
      },
      label,
    );

    expect(links).toEqual({
      lineName: "Q7",
      links: [
        { href: "/q7-4l-2005-2010", label: "Q7 4L (2005–2010)" },
        { href: "/q7-4m-2015-2019", label: "Q7 4M (2015–2019)" },
      ],
    });
  });

  it("links a generation back up to its line", () => {
    const links = modelLineLinks({ name: "Q7 4M 2015-2019", generations: null, family: { name: "Q7", modelName: "q7" } }, label);

    expect(links).toEqual({ lineName: "Q7", links: [{ href: "/q7", label: "Усі запчастини Q7" }] });
  });

  it("renders nothing for a model with a single generation", () => {
    expect(modelLineLinks({ name: "S7 C8", generations: null, family: null }, label)).toBeNull();
  });
});
