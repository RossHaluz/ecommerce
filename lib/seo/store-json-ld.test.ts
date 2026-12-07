import { describe, expect, it } from "vitest";
import uk from "@/messages/uk.json";
import { buildStoreJsonLd } from "./store-json-ld";

const store = buildStoreJsonLd("https://audiparts.com.ua");

describe("buildStoreJsonLd", () => {
  it("describes the shop with its own URL, phone and social profiles", () => {
    expect(store["@type"]).toBe("AutoPartsStore");
    expect(store.url).toBe("https://audiparts.com.ua/");
    expect(store.telephone).toBe("+380673834283");
    expect(store.sameAs).toEqual([
      "https://t.me/audiparts_ua",
      "https://www.instagram.com/audi_parts_khm/",
      "https://www.tiktok.com/@audiparts.khm",
    ]);
  });

  it("keeps the hours and address the contacts page shows", () => {
    const [weekdays, saturday] = store.openingHoursSpecification;
    expect(uk.contact.scheduleWeekdays).toContain(`${weekdays.opens} - ${weekdays.closes}`);
    expect(uk.contact.scheduleWeekend).toContain(`${saturday.opens} - ${saturday.closes}`);
    expect(uk.contact.addressValue).toContain(store.address.addressLocality);
    expect(uk.contact.addressValue).toContain("15/1");
  });
});
