import { describe, expect, it } from "vitest";
import { floatingLayerClass, floatingVisibility } from "./floating-layer-rule";

describe("floating layer rule", () => {
  it("keeps the Telegram card off the home page, lists, product, cart, search and VIN", () => {
    const busy = ["/", "/page/2", "/q7", "/categories/bampera/q7", "/product/fara-1", "/pl/product/fara-1", "/cart", "/search", "/vin", "/checkout", "/pl/q7"];
    for (const path of busy) {
      expect(floatingVisibility("channelPrompt", path)).toBe("nowhere");
    }
  });

  it("still invites to the channel on calm pages", () => {
    expect(floatingVisibility("channelPrompt", "/delivery")).toBe("everywhere");
    expect(floatingVisibility("channelPrompt", "/success")).toBe("everywhere");
  });

  it("hides the contacts button on a phone where it lay on a buy button or a form field", () => {
    for (const path of ["/product/fara-1", "/checkout", "/cart", "/vin", "/ru/cart"]) {
      expect(floatingVisibility("contactsButton", path)).toBe("desktopOnly");
    }
    expect(floatingVisibility("contactsButton", "/q7")).toBe("everywhere");
  });

  it("asks about the model only over a list", () => {
    expect(floatingVisibility("modelRating", "/categories/fary-peredni/q7-4m-2020-2024")).toBe("everywhere");
    for (const path of ["/product/fara-1", "/cart", "/search", "/vin", "/success"]) {
      expect(floatingVisibility("modelRating", path)).toBe("nowhere");
    }
  });

  it("turns the rule into classes: nothing to render, phone-hidden, or also hidden over «nothing found»", () => {
    expect(floatingLayerClass("channelPrompt", "/cart")).toBeNull();
    expect(floatingLayerClass("channelPrompt", "/product/fara-1")).toBeNull();
    expect(floatingLayerClass("channelPrompt", "/returns")).toBe("");
    expect(floatingLayerClass("contactsButton", "/search")).toBe("max-lg:[html[data-nothing-found]_&]:hidden");
    expect(floatingLayerClass("contactsButton", "/cart")).toBe("max-lg:hidden max-lg:[html[data-nothing-found]_&]:hidden");
  });
});
