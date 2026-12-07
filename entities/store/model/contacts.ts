/** Один дім для контактів магазину: шапка, футер, меню й сторінка «Контакти» беруть їх звідси. */
export const PHONE_NUMBERS = [
  { tel: "+380673834283", display: "+38 (067) 383 42 83", manager: "ihor" },
  { tel: "+380965722060", display: "+38 (096) 572 20 60", manager: "ivan" },
  { tel: "+380979104659", display: "+38 (097) 910 46 59", manager: "bohdan" },
] as const;

export const MAIN_PHONE = PHONE_NUMBERS[0];

const MAIN_DIGITS = MAIN_PHONE.tel.slice(1);

export const MAIN_PHONE_HREF = `tel:${MAIN_PHONE.tel}`;
export const TELEGRAM_URL = `https://t.me/+${MAIN_DIGITS}`;
export const VIBER_URL = `https://invite.viber.com/?number=${MAIN_DIGITS}`;
export const STORE_EMAIL = "audipartshm@gmail.com";
export const TELEGRAM_CHANNEL_URL = "https://t.me/audiparts_ua";
export const INSTAGRAM_URL = "https://www.instagram.com/audi_parts_khm/";
export const TIKTOK_URL = "https://www.tiktok.com/@audiparts.khm";

/** Чат із менеджером у застосунку Viber з уже набраним текстом; invite-посилання тексту не приймає. */
export const viberDraftUrl = (text: string) => `viber://chat?number=%2B${MAIN_DIGITS}&draft=${encodeURIComponent(text)}`;
