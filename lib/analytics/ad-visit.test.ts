import { describe, expect, it } from "vitest";
import { adSourceFromUrl, rememberAdVisit, rememberedAdSource, withAdMark } from "./ad-visit";

const memory = () => {
  const data = new Map<string, string>();
  return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => void data.set(key, value) };
};
const DAY = 24 * 60 * 60 * 1000;
const SITE = "https://audiparts.com.ua/q7-4m-2015-2019";

describe("adSourceFromUrl", () => {
  it("recognises a Google Ads click by the click id Google appends", () => {
    expect(adSourceFromUrl(`${SITE}?gclid=Cj0KCQ`)).toBe("google-ads");
    expect(adSourceFromUrl(`${SITE}?gbraid=0AAAA`)).toBe("google-ads");
    expect(adSourceFromUrl(`${SITE}?utm_source=Google&utm_medium=cpc`)).toBe("google-ads");
  });

  it("treats everything else as not from ads", () => {
    expect(adSourceFromUrl(SITE)).toBeNull();
    expect(adSourceFromUrl(`${SITE}?utm_source=google&utm_medium=organic`)).toBeNull();
    expect(adSourceFromUrl(`${SITE}?gclid=`)).toBeNull();
    expect(adSourceFromUrl("not a url")).toBeNull();
  });
});

describe("rememberAdVisit / rememberedAdSource", () => {
  it("remembers an ad visit for 30 days", () => {
    const storage = memory();
    rememberAdVisit(storage, `${SITE}?gclid=x`, 0);

    expect(rememberedAdSource(storage, 29 * DAY)).toBe("google-ads");
    expect(rememberedAdSource(storage, 31 * DAY)).toBeNull();
  });

  it("keeps the ad's credit when the visitor later comes back on their own", () => {
    const storage = memory();
    rememberAdVisit(storage, `${SITE}?gclid=x`, 0);
    rememberAdVisit(storage, SITE, DAY);

    expect(rememberedAdSource(storage, 2 * DAY)).toBe("google-ads");
  });

  it("is null without a visit and survives broken storage contents", () => {
    expect(rememberedAdSource(memory(), 0)).toBeNull();
    const broken = memory();
    broken.setItem("audiparts:ad-visit", "{not json");
    expect(rememberedAdSource(broken, 0)).toBeNull();
    broken.setItem("audiparts:ad-visit", JSON.stringify({ source: "evil", at: 0 }));
    expect(rememberedAdSource(broken, 0)).toBeNull();
  });
});

describe("withAdMark", () => {
  it("adds a short mark the manager sees in the first message", () => {
    expect(withAdMark("Ціна на фару, арт. 8530?", "google-ads")).toBe("Ціна на фару, арт. 8530? (Google)");
    expect(withAdMark("Ціна на фару, арт. 8530?", null)).toBe("Ціна на фару, арт. 8530?");
  });
});
