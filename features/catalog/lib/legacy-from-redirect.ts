/**
 * Стара адреса з ?from= (крихти до 06.10.2026) → та сама сторінка без нього; null — переадресація не потрібна.
 * Google тримав частину таких адрес канонічними всупереч canonical, тож лише 308 переносить їхні покази.
 */
export function legacyFromRedirect(url: URL): URL | null {
  if (!url.searchParams.has("from")) return null;
  const target = new URL(url);
  target.searchParams.delete("from");
  return target;
}
