/** Головна — і «/» у браузері, і «/uk» у серверному рендері: інакше крихти ховались лише після гідратації й зсували сторінку. */
export const isHomePath = (path: string, locale?: string) =>
  path.split("/").filter((part) => part && part !== locale).length === 0;
