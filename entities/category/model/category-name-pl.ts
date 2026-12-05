import { formatCategoryName } from "@/lib/seo/format-category-name";

// У базі назви категорій лише українською; без перекладу польська видача показувала кирилицю в title.
const CATEGORY_NAMES_PL: Record<string, string> = {
  aksesuary: "Akcesoria",
  akustyka: "Nagłośnienie",
  bagazhnyk: "Bagażnik",
  bampera: "Zderzaki",
  "bamperakomplektuyuchi-zapchastyny-": "Elementy zderzaków",
  dakh: "Dach",
  datchyky: "Czujniki",
  dveri: "Drzwi",
  "dveri-komplektuyuchi-zapchatyny": "Elementy drzwi",
  "dvygun--akpp": "Silnik i skrzynia biegów",
  dzerkala: "Lusterka",
  elektronika: "Elektronika",
  "elektronni-bloky-upravlinnya": "Sterowniki elektroniczne",
  "fary-peredni": "Reflektory przednie",
  "fonari-zadni": "Lampy tylne",
  "galmivna-systema": "Układ hamulcowy",
  "insha-elektryka": "Pozostała elektryka",
  inshe: "Inne",
  "interyer-salonu": "Elementy wnętrza",
  kapoty: "Maski",
  "kapoty-komplektuyuchi-zapchatyny": "Elementy maski",
  "khodova-chastyna-i-rulove-upravlinnya": "Zawieszenie i układ kierowniczy",
  "klyapa-bagazhnyka-komplektuyuchi": "Elementy klapy bagażnika",
  "komplektuyuchi-do-far": "Elementy reflektorów",
  "komplekty-shtampovanykh-detaley": "Zestawy części blacharskich",
  kryla: "Błotniki",
  "kryla-komplektuyuchi-zapchastyny": "Elementy błotników",
  "kryshka-bagazhnyka": "Klapy bagażnika",
  "kuzovni-chastyny": "Części karoserii",
  "obshyvky-salona": "Tapicerka i boczki",
  optyka: "Oświetlenie",
  "palyvna-systema": "Układ paliwowy",
  pidkrylky: "Nadkola",
  porogy: "Progi",
  radiatory: "Chłodnice",
  "reshitky-radiatora": "Atrapy chłodnicy",
  "reshitky-v-bamper": "Kratki zderzaka",
  salon: "Wnętrze",
  "shyny-i-dysky": "Opony i felgi",
  sklo: "Szyby",
  spoylery: "Spojlery",
  "systema-bezpeky": "Systemy bezpieczeństwa",
  "systema-kondytsionuvannya---opalennya---ventylyatsiyi": "Klimatyzacja, ogrzewanie i wentylacja",
  "systema-okholodzhennya-dvyguna": "Układ chłodzenia silnika",
  "ustanovochna-paneltelevizor": "Pas przedni",
  "ventylyatory-okholodzhennya": "Wentylatory chłodnicy",
  "vykhlopna-systema": "Układ wydechowy",
  zakhysty: "Osłony",
};

interface CategoryNameInput {
  slug: string;
  name: string;
  locale: string;
}

/** Назва категорії мовою сторінки; нова категорія без перекладу лишається з назвою з бази. */
export const localizedCategoryName = ({ slug, name, locale }: CategoryNameInput) =>
  (locale === "pl" && CATEGORY_NAMES_PL[slug]) || formatCategoryName(name);
