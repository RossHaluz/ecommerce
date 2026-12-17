import { afterEach, describe, expect, it, vi } from "vitest";
import { afterNextPaint } from "./after-next-paint";

describe("afterNextPaint", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("runs the work in a task after the frame, never inside the tap or the frame callback", () => {
    vi.useFakeTimers();
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => frames.push(callback));
    const work = vi.fn();

    afterNextPaint(work);
    expect(work).not.toHaveBeenCalled();

    // The browser paints only after the frame callbacks return.
    frames[0](0);
    expect(work).not.toHaveBeenCalled();

    vi.runAllTimers();
    expect(work).toHaveBeenCalledOnce();
  });
});
