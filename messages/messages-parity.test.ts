import { describe, expect, it } from "vitest";
import uk from "./uk.json";
import ru from "./ru.json";
import pl from "./pl.json";

// Ключ, якого немає в одній мові, next-intl показує як сирий «returns.sections…» — це видно лише на проді.
const shape = (value: unknown): unknown => {
  if (Array.isArray(value)) return `array(${value.length})`;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]));
  }
  return typeof value;
};

describe("messages", () => {
  it.each([
    ["ru", ru],
    ["pl", pl],
  ])("%s має ті самі ключі й ту саму кількість пунктів у списках, що й українська", (_locale, messages) => {
    expect(shape(messages)).toEqual(shape(uk));
  });
});
