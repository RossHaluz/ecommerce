// Ці розділи читає лише сервер (getTranslations): у браузері вони були б зайвими ~8 КБ у кожній сторінці, двічі — в HTML і RSC.
export const SERVER_ONLY_NAMESPACES = ["returns", "aboutPage", "deliveryPage", "notFound", "meta", "holidayNotice"] as const;

/** Переклади для NextIntlClientProvider — без розділів, які браузеру не потрібні. */
export const clientMessages = <T extends object>(messages: T): T =>
  Object.fromEntries(
    Object.entries(messages).filter(([namespace]) => !(SERVER_ONLY_NAMESPACES as readonly string[]).includes(namespace)),
  ) as T;
