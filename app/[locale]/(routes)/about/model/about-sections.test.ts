import { describe, expect, it } from "vitest";
import uk from "@/messages/uk.json";
import pl from "@/messages/pl.json";
import { buildAboutSections } from "./about-sections";

describe("buildAboutSections", () => {
  it("fills the warehouse section with the address and hours the contacts page shows", () => {
    const warehouse = buildAboutSections(uk.aboutPage, uk.contact).at(-1);
    expect(warehouse?.text).toContain(uk.contact.addressValue);
    expect(warehouse?.text).toContain(uk.contact.scheduleWeekdays);
    expect(warehouse?.text).toContain(uk.contact.scheduleWeekend);
    expect(warehouse?.text).not.toContain("{");
  });

  it("builds every section in both languages", () => {
    for (const messages of [uk, pl]) {
      const sections = buildAboutSections(messages.aboutPage, messages.contact);
      expect(sections).toHaveLength(4);
      expect(sections.every((s) => s.title && (s.text || s.items?.length))).toBe(true);
      expect(sections.at(-1)?.text).not.toContain("{");
    }
  });
});
