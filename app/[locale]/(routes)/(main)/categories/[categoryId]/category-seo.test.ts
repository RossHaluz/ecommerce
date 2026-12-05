import { describe, expect, it, vi } from "vitest";
import { createTranslator } from "next-intl";
import uk from "@/messages/uk.json";
import pl from "@/messages/pl.json";
import { getCategorySeo } from "./category-seo";

const MESSAGES = { uk, pl } as const;

vi.mock("next-intl/server", () => ({
  getTranslations: async ({ locale, namespace }: { locale: "uk" | "pl"; namespace: string }) =>
    createTranslator({ locale, messages: MESSAGES[locale], namespace: namespace as never }),
}));

const headlights = { categorySlug: "fary-peredni", categoryName: "Фари передні", productCount: 40 };

describe("getCategorySeo", () => {
  it("польська сторінка називає категорію польською — кирилиця в title не клікається", async () => {
    const seo = await getCategorySeo({ locale: "pl", ...headlights });

    expect(seo.title).toBe("Reflektory przednie Audi — kup, cena | Audiparts");
    expect(seo.h1).toBe("Reflektory przednie Audi");
  });

  it("українська лишає назву з бази", async () => {
    const seo = await getCategorySeo({ locale: "uk", ...headlights });

    expect(seo.h1).toBe("Фари передні Audi");
  });
});
