import { looksLikeOe } from "./exact-oe";

const isDigitsOnly = (query: string) => /^\d+$/.test(query.replace(/[\s.-]/g, ""));

/** Номер деталі — наш артикул, шматок OE («821 106») чи OE-номер: він сам називає деталь, тож модель тут ні до чого. */
export const looksLikePartNumber = (query: string) => isDigitsOnly(query) || looksLikeOe(query);
