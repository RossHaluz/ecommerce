import { describe, expect, it } from "vitest";
import { createTranslator } from "next-intl";
import uk from "@/messages/uk.json";
import pl from "@/messages/pl.json";
import { buildProductPassport, passportText, type PassportTranslate } from "./product-passport";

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
    expect(buildProductPassport(headlight, translator("uk"), { withRussianPhrases: true })).toEqual({
      intro: "Фара ліва matrix Q8 для Audi Q8 (2018–2023) — оригінальна вживана деталь, OE-номер 4M8941035.",
      stock: {
        state: "inStock",
        text: "Є в наявності: відправимо Новою поштою, доставка по Україні 2–3 дні, оплата при отриманні або на картку.",
      },
      check: "Звірте OE-номер на своїй деталі з 4M8941035 або надішліть VIN у Viber чи Telegram — менеджер безкоштовно перевірить сумісність.",
      searchPhrases: ["фара Audi Q8 б/у", "4M8941035"],
    });
  });

  it("does not invent an OE number, a model or a condition the part does not have", () => {
    const passport = buildProductPassport({ title: "кронштейн", quantity: 0, categories: [], models: [] }, translator("uk"), {
      withRussianPhrases: true,
    });

    expect(passport.intro).toBe("Кронштейн для Audi — оригінальна деталь.");
    expect(passport.check).toContain("Надішліть VIN");
    expect(passport.searchPhrases).toEqual([]);
  });

  it("does not show a placeholder as the OE number", () => {
    const passport = buildProductPassport({ ...headlight, catalog_number: "8MA" }, translator("uk"), { withRussianPhrases: true });

    expect(passport.intro).toBe("Фара ліва matrix Q8 для Audi Q8 (2018–2023) — оригінальна вживана деталь.");
    expect(passport.searchPhrases).toEqual(["фара Audi Q8 б/у"]);
  });

  it("calls a part the manager marked non-original a replacement, with a catalogue number instead of an OE number", () => {
    const foglight = {
      title: "фара протитуманна левая нова (не оригінал)",
      catalog_number: "8T0941699B",
      condition: "new" as const,
      quantity: 1,
      models: [{ model: { name: "Q5 8R" } }],
    };

    expect(buildProductPassport(foglight, translator("uk"), { withRussianPhrases: false }).intro).toBe(
      "Фара протитуманна левая нова (не оригінал) для Audi Q5 8R — неоригінальна деталь (замінник), нова, каталожний номер 8T0941699B.",
    );
    expect(buildProductPassport(foglight, translator("pl"), { withRussianPhrases: false }).intro).toContain(
      "nieoryginalna część (zamiennik), nowa",
    );
  });

  it("does not add Audi to a part of another make that has no models", () => {
    const starter = { title: "стартер ford", catalog_number: "CV6T11000AB", quantity: 1, models: [] };

    expect(buildProductPassport(starter, translator("uk"), { withRussianPhrases: false }).intro).toBe(
      "Стартер ford — оригінальна деталь, OE-номер CV6T11000AB.",
    );
  });

  it("says the part is on order or sold, as the shop holds it", () => {
    expect(buildProductPassport({ ...headlight, quantity: 0 }, translator("uk"), { withRussianPhrases: false }).stock).toMatchObject({
      state: "onOrder",
      text: expect.stringContaining("Під замовлення"),
    });
    expect(buildProductPassport({ ...headlight, isArchived: true }, translator("uk"), { withRussianPhrases: false }).stock.state).toBe("sold");
  });

  it("names at most three models and the brand only for Audi ones", () => {
    const models = ["Q7 4M 2015-2019", "TOUAREG 2018-", "Q8 2018- 2023", "Q7 4M 2020-2024"].map((name) => ({ model: { name } }));
    const { intro } = buildProductPassport({ ...headlight, models }, translator("uk"), { withRussianPhrases: false });

    expect(intro).toContain("для Audi Q7 4M (2015–2019), TOUAREG (2018+), Audi Q8 (2018–2023) та інших моделей —");
  });

  it("speaks Polish on the Polish page and leaves the Russian phrasings out", () => {
    const passport = buildProductPassport(headlight, translator("pl"), { withRussianPhrases: false });

    expect(passport.intro).toBe("Фара ліва matrix Q8 do Audi Q8 (2018–2023) — oryginalna część używana, numer OE 4M8941035.");
    expect(passport.searchPhrases).toEqual([]);
  });
});

describe("passportText", () => {
  it("joins the description into one text for the Product markup", () => {
    const passport = buildProductPassport(headlight, translator("uk"), { withRussianPhrases: true });

    expect(passportText(passport)).toBe(`${passport.intro} ${passport.stock.text} ${passport.check}`);
  });

  it("puts the manager's note first, as plain text — Google used to get only the note", () => {
    const passport = buildProductPassport(headlight, translator("uk"), { withRussianPhrases: true });

    expect(passportText(passport, "<p>ціна вказана <b>без</b> омивачів</p>")).toBe(`ціна вказана без омивачів ${passportText(passport)}`);
  });
});
