import {
  INSTAGRAM_URL,
  MAIN_PHONE,
  STORE_EMAIL,
  TELEGRAM_CHANNEL_URL,
  TIKTOK_URL,
} from "@/entities/store/model/contacts";
import { SITE_NAME } from "./site-name";

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

/**
 * schema.org AutoPartsStore: адреса, графік і профілі магазину для локальної видачі та картки бренду.
 * Графік і адреса — ті самі, що в contact.schedule* / contact.addressValue: міняти разом.
 */
export const buildStoreJsonLd = (siteUrl: string) => ({
  "@context": "https://schema.org",
  "@type": "AutoPartsStore",
  "@id": `${siteUrl}/#store`,
  name: SITE_NAME,
  url: `${siteUrl}/`,
  foundingDate: "2021",
  telephone: MAIN_PHONE.tel,
  email: STORE_EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "вул. Молодіжна, 15/1",
    addressLocality: "Хмельницький",
    addressCountry: "UA",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: WEEKDAYS, opens: "09:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "15:00" },
  ],
  sameAs: [TELEGRAM_CHANNEL_URL, INSTAGRAM_URL, TIKTOK_URL],
});
