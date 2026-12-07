import type { InfoSectionContent } from "@/components/info-page/info-section";

export interface AboutPageCopy {
  whoTitle: string;
  whoText: string;
  sourceTitle: string;
  sourceText: string;
  whyTitle: string;
  whyItems: string[];
  warehouseTitle: string;
  warehouseText: string;
}

interface StoreContact {
  addressValue: string;
  scheduleWeekdays: string;
  scheduleWeekend: string;
}

/** Адреса й графік — з тих самих перекладів, що й «Контакти», щоб сторінки не розійшлися. */
export const buildAboutSections = (page: AboutPageCopy, contact: StoreContact): InfoSectionContent[] => [
  { title: page.whoTitle, text: page.whoText },
  { title: page.sourceTitle, text: page.sourceText },
  { title: page.whyTitle, items: page.whyItems },
  {
    title: page.warehouseTitle,
    text: page.warehouseText
      .replace("{address}", contact.addressValue)
      .replace("{schedule}", `${contact.scheduleWeekdays}, ${contact.scheduleWeekend}`),
  },
];
