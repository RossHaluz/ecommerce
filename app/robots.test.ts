import { describe, expect, it } from "vitest";
import robots, { AI_TRAINING_BOTS, RSC_PAYLOAD_DISALLOW } from "./robots";

const rules = () => {
  const { rules } = robots();
  return Array.isArray(rules) ? rules : [rules];
};

// Як Google читає шаблон robots.txt: збіг з початку шляху, «*» — будь-які символи.
const blockedBy = (pattern: string, path: string) =>
  new RegExp(`^${pattern.split("*").map((part) => part.replace(/[.?+^$()[\]{}|\\]/g, "\\$&")).join(".*")}`).test(path);
const isBlocked = (path: string) => RSC_PAYLOAD_DISALLOW.some((pattern) => blockedBy(pattern, path));

describe("robots", () => {
  it("закриває весь сайт ботам навчання ШІ", () => {
    const aiRule = rules().find((rule) => rule.userAgent === AI_TRAINING_BOTS);
    expect(aiRule?.disallow).toBe("/");
    expect(AI_TRAINING_BOTS).toContain("GPTBot");
  });

  it("пошукові боти не потрапляють у заборону — від них залежить SEO", () => {
    for (const bot of ["Googlebot", "bingbot", "OAI-SearchBot"]) {
      expect(AI_TRAINING_BOTS).not.toContain(bot);
    }
  });

  it("решта сайту відкрита для всіх, приватні сторінки закриті", () => {
    const common = rules().find((rule) => rule.userAgent === "*");
    expect(common?.allow).toBe("/");
    expect(common?.disallow).toEqual(expect.arrayContaining(["/account", "/cart", "/checkout", "/search", "/success"]));
  });

  it("закриває ті самі приватні сторінки й під префіксом мови, але не саму польську версію", () => {
    const common = rules().find((rule) => rule.userAgent === "*");
    expect(common?.disallow).toEqual(expect.arrayContaining(["/pl/search", "/pl/cart", "/pl/checkout", "/pl/account", "/pl/success"]));
    expect(common?.disallow).not.toContain("/pl");
  });

  it("закриває дані переходів Next.js (?_rsc=), але не самі сторінки з параметрами", () => {
    const common = rules().find((rule) => rule.userAgent === "*");
    expect(common?.disallow).toEqual(expect.arrayContaining(RSC_PAYLOAD_DISALLOW));

    expect(isBlocked("/categories/bampera?_rsc=12kfz")).toBe(true);
    expect(isBlocked("/ru/categories/optyka?_rsc=oqfct")).toBe(true);
    expect(isBlocked("/?_rsc=2l0y0")).toBe(true);
    expect(isBlocked("/q7?page=2&_rsc=1m7av")).toBe(true);

    expect(isBlocked("/categories/bampera")).toBe(false);
    expect(isBlocked("/categories/bampera/q7?page=2")).toBe(false);
    expect(isBlocked("/?sortByPrice=new")).toBe(false);
    expect(isBlocked("/product/likhtar-zadniy-livyy-q7-2-rest-4m0945075b-9528")).toBe(false);
  });
});
