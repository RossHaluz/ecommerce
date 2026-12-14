import { describe, expect, it, vi } from "vitest";
import { announceModelPicked, onModelPicked } from "./model-picked-signal";

describe("model picked signal", () => {
  it("tells every listener which model was chosen", () => {
    const first = vi.fn();
    const second = vi.fn();
    const stopFirst = onModelPicked(first);
    const stopSecond = onModelPicked(second);

    announceModelPicked("Q7 4M (2015–2019)");

    expect(first).toHaveBeenCalledWith("Q7 4M (2015–2019)");
    expect(second).toHaveBeenCalledWith("Q7 4M (2015–2019)");
    stopFirst();
    stopSecond();
  });

  it("stops telling a listener once it unsubscribed", () => {
    const listener = vi.fn();
    const stop = onModelPicked(listener);
    stop();

    announceModelPicked("A6 C8");

    expect(listener).not.toHaveBeenCalled();
  });
});
