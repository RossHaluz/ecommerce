export const PHOTO_ZOOM = 2.5;

interface Box {
  width: number;
  height: number;
}

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);

/** Scroll offset that puts the tapped point of the photo in the middle of the box after zooming in. */
export const zoomScrollOffset = (tap: { x: number; y: number }, box: Box, scale = PHOTO_ZOOM) => ({
  left: clamp(tap.x * scale - box.width / 2, box.width * (scale - 1)),
  top: clamp(tap.y * scale - box.height / 2, box.height * (scale - 1)),
});
