import { describe, expect, it } from "vitest";
import { isOriginalPart } from "./is-original-part";

describe("isOriginalPart", () => {
  it.each(["фара протитуманна  левая нова (не оригінал)", "фара неоригінал", "дзеркало не оригинал", "решітка аналог", "бампер замінник"])(
    "неоригінальна: %s",
    (title) => expect(isOriginalPart(title)).toBe(false),
  );

  it.each(["фара ліва full led q7 4m", "решітка переднього бампера нова", "кронштейн"])("оригінальна: %s", (title) =>
    expect(isOriginalPart(title)).toBe(true),
  );
});
