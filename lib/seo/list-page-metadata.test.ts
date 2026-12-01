import { describe, expect, it, vi } from "vitest";
import { createTranslator } from "next-intl";
import uk from "@/messages/uk.json";
import { forListPage, withPageNumber } from "./list-page-metadata";

vi.mock("next-intl/server", () => ({
  getTranslations: async ({ namespace }: { namespace: string }) =>
    createTranslator({ locale: "uk", messages: uk, namespace: namespace as never }),
}));

describe("withPageNumber", () => {
  it("puts the page before the shop name", () => {
    expect(withPageNumber("Бампери Audi Q8 (2018–2023) — 18 шт., б/у та нові | Audiparts", "сторінка 2")).toBe(
      "Бампери Audi Q8 (2018–2023) — 18 шт., б/у та нові — сторінка 2 | Audiparts",
    );
  });

  it("appends it when the title has no shop name", () => {
    expect(withPageNumber("Запчастини до Ауді (Audi) б/у та нові — купити в Audiparts", "сторінка 3")).toBe(
      "Запчастини до Ауді (Audi) б/у та нові — купити в Audiparts — сторінка 3",
    );
  });
});

describe("forListPage", () => {
  const meta = { title: "Запчастини Audi Q8 (2018–2023) — купити, ціна | Audiparts", description: "y" };

  // The social preview is built afterwards from this title (withSocialPreview), so it is numbered too.
  it("numbers the title of page 2 onwards", async () => {
    const paged = await forListPage(meta, "uk", 2);

    expect(paged.title).toBe("Запчастини Audi Q8 (2018–2023) — купити, ціна — сторінка 2 | Audiparts");
    expect(paged.description).toBe("y");
  });

  it("leaves the first page as it is", async () => {
    expect(await forListPage(meta, "uk", 1)).toBe(meta);
  });
});
