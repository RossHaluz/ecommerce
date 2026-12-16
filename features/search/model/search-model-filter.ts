import { looksLikePartNumber } from "./part-number";

/**
 * Модель, якою звужуємо пошук, або `null`. Номер деталі шукаємо по всьому каталогу: фільтр моделі лише ховав
 * знахідку (фара Q8 за 4M8941035 не знаходилась, коли в «Моя Audi» стояла Q7; артикул чужої моделі — теж).
 */
export const searchModelFilter = (query: string, onlyMyModel: boolean, myModelSlug: string | null): string | null =>
  onlyMyModel && myModelSlug && !looksLikePartNumber(query) ? myModelSlug : null;
