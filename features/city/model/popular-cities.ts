import type { ChosenCity } from "./chosen-city";

// Записи з довідника Нової пошти (searchSettlements, 11.12.2026); Хмельницький — там наш склад.
export const POPULAR_CITIES: readonly ChosenCity[] = [
  { ref: "8d5a980d-391c-11dd-90d9-001a92567626", label: "м. Київ, Київська обл.", name: "Київ" },
  { ref: "db5c88f5-391c-11dd-90d9-001a92567626", label: "м. Львів, Львівська обл.", name: "Львів" },
  { ref: "db5c88f0-391c-11dd-90d9-001a92567626", label: "м. Дніпро, Дніпропетровська обл.", name: "Дніпро" },
  { ref: "db5c88e0-391c-11dd-90d9-001a92567626", label: "м. Харків, Харківська обл.", name: "Харків" },
  { ref: "db5c88d0-391c-11dd-90d9-001a92567626", label: "м. Одеса, Одеська обл.", name: "Одеса" },
  { ref: "db5c88ac-391c-11dd-90d9-001a92567626", label: "м. Хмельницький, Хмельницька обл.", name: "Хмельницький" },
];
