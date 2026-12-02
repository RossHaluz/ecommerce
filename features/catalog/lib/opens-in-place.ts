export interface ClickLike {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  defaultPrevented: boolean;
  target: unknown;
}

const insideLink = (target: unknown) =>
  typeof (target as Element | null)?.closest === "function" && Boolean((target as Element).closest("a"));

/** Клік, після якого посилання відкриється в цій же вкладці; Ctrl/⌘/середня кнопка — нова вкладка, ця лишається. */
export function opensInPlace(click: ClickLike): boolean {
  if (click.defaultPrevented || click.button !== 0) return false;
  if (click.metaKey || click.ctrlKey || click.shiftKey || click.altKey) return false;
  return insideLink(click.target);
}
