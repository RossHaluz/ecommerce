import { describe, expect, it } from "vitest";
import type { Product } from "@/lib/types";
import { lastAddedSlug, mergeSuggestions, pickSuggestions, suggestionModel } from "./suggestions";

const priced = (id: string, price = "100") => ({ id, price }) as Product;

describe("suggestionModel", () => {
  it("модель першого товару, що її має", () => {
    const items = [
      { id: "a", models: [] },
      { id: "b", models: [{ model: { modelName: "q8-4m-2018-2023" } }] },
    ];
    expect(suggestionModel(items)).toBe("q8-4m-2018-2023");
  });

  it("жоден товар без моделі (універсальні) — нема з чого підбирати", () => {
    expect(suggestionModel([{ id: "a" }])).toBeNull();
    expect(suggestionModel(undefined)).toBeNull();
  });
});

describe("pickSuggestions", () => {
  it("прибирає те, що вже в кошику", () => {
    const products = [priced("a"), priced("b"), priced("c")];
    expect(pickSuggestions(products, [{ id: "b" }]).map((p) => p.id)).toEqual(["a", "c"]);
  });

  it("не пропонує товар без ціни — інакше «+» кладе рядок за 0 ₴ у замовлення", () => {
    const products = [priced("seal", "0"), priced("no-price", ""), priced("fender", "250")];
    expect(pickSuggestions(products, []).map((p) => p.id)).toEqual(["fender"]);
  });
});

describe("lastAddedSlug", () => {
  it("останній покладений товар", () => {
    expect(lastAddedSlug([{ id: "a", product_name: "fara-prava" }, { id: "b", product_name: "kapot" }])).toBe("kapot");
  });

  it("порожній кошик — нема від чого рахувати", () => {
    expect(lastAddedSlug([])).toBeNull();
    expect(lastAddedSlug(undefined)).toBeNull();
  });
});

describe("mergeSuggestions", () => {
  it("спершу схожі на останній, далі під модель, без повторів і без того, що в кошику", () => {
    const similar = [priced("pair"), priced("in-cart")];
    const byModel = [priced("pair"), priced("hood")];
    expect(mergeSuggestions(similar, byModel, [{ id: "in-cart" }]).map((p) => p.id)).toEqual(["pair", "hood"]);
  });

  it("схожі для іншої машини не пропонує, коли в кошику вже є модель", () => {
    const fits = (id: string, modelName: string) => ({ id, price: "100", models: [{ model: { modelName } }] }) as unknown as Product;
    const items = [{ id: "right", models: [{ model: { modelName: "q5-80a" } }] }];
    const similar = [fits("left-q5", "q5-80a"), fits("left-q8", "q8")];
    expect(mergeSuggestions(similar, [], items).map((p) => p.id)).toEqual(["left-q5"]);
  });

  it("лише під модель, поки схожі ще не прийшли", () => {
    expect(mergeSuggestions(undefined, [priced("hood")], []).map((p) => p.id)).toEqual(["hood"]);
  });
});
