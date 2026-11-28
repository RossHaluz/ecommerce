import { describe, expect, it } from "vitest";
import { createTranslator } from "next-intl";
import uk from "@/messages/uk.json";
import pl from "@/messages/pl.json";
import { buildProductPassport, type PassportTranslate } from "./product-passport";

const translator = (locale: "uk" | "pl") =>
  createTranslator({ locale, messages: locale === "uk" ? uk : pl, namespace: "product.passport" }) as unknown as PassportTranslate;

const headlight = {
  title: "фара ліва matrix  q8",
  catalog_number: "4M8941035",
  condition: "used" as const,
  quantity: 1,
  categories: [
    { category: { name: "Оптика", category_name: "optyka", parentId: null } },
    { category: { name: "Фари передні", category_name: "fary-peredni", parentId: "optyka" } },
  ],
  models: [{ model: { name: "Q8 2018- 2023" } }],
};

describe("buildProductPassport", () => {
  it("describes the part from its own data and adds the Russian phrasings people search", () => {
    expect(buildProductPassport(headlight, translator("uk"), { withRussianPhrases: true })).toEqual([
      "Фара ліва matrix Q8 для Audi Q8 (2018–2023) — оригінальна вживана деталь, OE-номер 4M8941035.",
      "Є в наявності: відправимо Новою поштою, доставка по Україні 2–3 дні, оплата при отриманні або на картку.",
      "Звірте OE-номер на своїй деталі з 4M8941035 або надішліть VIN у Viber чи Telegram — менеджер безкоштовно перевірить сумісність.",
      "Також шукають: «фара Audi Q8 б/у», «4M8941035».",
    ]);
  });

  it("does not invent an OE number, a model or a condition the part does not have", () => {
    const [intro, , check, ...rest] = buildProductPassport(
      { title: "кронштейн", quantity: 0, categories: [], models: [] },
      translator("uk"),
      { withRussianPhrases: true },
    );

    expect(intro).toBe("Кронштейн для Audi — оригінальна деталь.");
    expect(check).toContain("Надішліть VIN");
    expect(rest).toEqual([]);
  });

  it("says the part is on order or sold, as the shop holds it", () => {
    expect(buildProductPassport({ ...headlight, quantity: 0 }, translator("uk"), { withRussianPhrases: false })[1]).toContain("Під замовлення");
    expect(buildProductPassport({ ...headlight, isArchived: true }, translator("uk"), { withRussianPhrases: false })[1]).toContain("уже продано");
  });

  it("names at most three models and the brand only for Audi ones", () => {
    const models = ["Q7 4M 2015-2019", "TOUAREG 2018-", "Q8 2018- 2023", "Q7 4M 2020-2024"].map((name) => ({ model: { name } }));
    const [intro] = buildProductPassport({ ...headlight, models }, translator("uk"), { withRussianPhrases: false });

    expect(intro).toContain("для Audi Q7 4M (2015–2019), TOUAREG (2018+), Audi Q8 (2018–2023) та інших моделей —");
  });

  it("speaks Polish on the Polish page and leaves the Russian phrasings out", () => {
    const passport = buildProductPassport(headlight, translator("pl"), { withRussianPhrases: false });

    expect(passport[0]).toBe("Фара ліва matrix Q8 do Audi Q8 (2018–2023) — oryginalna część używana, numer OE 4M8941035.");
    expect(passport.join(" ")).not.toContain("фары");
  });
});
