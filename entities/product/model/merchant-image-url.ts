import { productImageUrl } from "./product-image-url";
import type { SizedPhoto } from "./lead-with-large-photo";

// Google caches a photo by its URL; an upscaled file kept its name, so the size in the URL makes Google fetch it again.
export function merchantImageUrl({ url, width, height }: SizedPhoto): string | null {
  const src = productImageUrl(url);
  if (!src || width == null || height == null) return src;
  return `${src}?v=${width}x${height}`;
}
