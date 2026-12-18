/** Runs `work` in a task after the next frame is painted, so the visible answer to a tap ships before heavy work starts. */
export const afterNextPaint = (work: () => void) => {
  requestAnimationFrame(() => setTimeout(work, 0));
};
