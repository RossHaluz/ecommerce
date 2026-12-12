import { describe, expect, it, vi } from "vitest";
import { createTranslator } from "next-intl";
import uk from "@/messages/uk.json";
import pl from "@/messages/pl.json";
import { formatUah } from "@/lib/format/price";
import { getCategoryModelSeo } from "./category-model-seo";

const MESSAGES = { uk, pl } as const;

vi.mock("next-intl/server", () => ({
  getTranslations: async ({ locale, namespace }: { locale: "uk" | "pl"; namespace: string }) =>
    createTranslator({ locale, messages: MESSAGES[locale], namespace: namespace as never }),
}));

const bumpersQ8 = { categorySlug: "bampera", categoryName: "Бампери", modelName: "Q8 2018- 2023", productCount: 18 };

describe("getCategoryModelSeo", () => {
  it("називає кількість і «б/у та нові» в заголовку — те, за що клікають у видачі", async () => {
    const seo = await getCategoryModelSeo({ locale: "uk", ...bumpersQ8 });

    expect(seo.title).toBe("Бампери Audi Q8 (2018–2023) — 18 шт., б/у та нові | Audiparts");
    expect(seo.h1).toBe("Бампери Audi Q8 (2018–2023)");
  });

  it("не обіцяє цін в описі: у багатьох парах більшість деталей «договірна»", async () => {
    const seo = await getCategoryModelSeo({ locale: "uk", ...bumpersQ8 });

    expect(seo.description).toContain("б/у та нові: 18 деталей в каталозі");
    expect(seo.description).not.toMatch(/цін/);
  });

  it("каже «від … ₴», коли в наявності є деталь з ціною — ціна в сніпеті тягне клік, як на сторінці товару", async () => {
    const seo = await getCategoryModelSeo({ locale: "uk", ...bumpersQ8, fromPriceUah: 8500 });

    expect(seo.description).toContain(`б/у та нові — від ${formatUah(8500)}: 18 деталей в каталозі`);
    expect(seo.title).toBe("Бампери Audi Q8 (2018–2023) — 18 шт., б/у та нові | Audiparts");
  });

  it("польська — ті самі факти, і назва категорії польською, а не кирилицею", async () => {
    const seo = await getCategoryModelSeo({ locale: "pl", ...bumpersQ8, productCount: 1 });

    expect(seo.title).toBe("Zderzaki Audi Q8 (2018–2023) — używane i nowe, dobór po VIN | Audiparts");
    expect(seo.h1).toBe("Zderzaki Audi Q8 (2018–2023)");
    expect(seo.description).toContain("1 część w katalogu");
  });

  it("не пише в заголовку «2 шт.» — мала кількість у сніпеті відлякує клік; опис кількість зберігає", async () => {
    const few = await getCategoryModelSeo({ locale: "uk", ...bumpersQ8, productCount: 4 });
    const enough = await getCategoryModelSeo({ locale: "uk", ...bumpersQ8, productCount: 5 });

    expect(few.title).toBe("Бампери Audi Q8 (2018–2023) — б/у та нові, підбір за VIN | Audiparts");
    expect(few.description).toContain("4 деталі в каталозі");
    expect(enough.title).toBe("Бампери Audi Q8 (2018–2023) — 5 шт., б/у та нові | Audiparts");
  });
});
