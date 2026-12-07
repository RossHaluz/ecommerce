// GSC 2026-12: «запчасти ауди», «купить запчасти на ауди» sit at 23–90 while the Ukrainian wording sits at 11–13 —
// the pages simply had no Russian wording. Shown on Ukrainian pages only; on the Polish ones it would be a third language.

/** Years are not typed into a search: «фара Audi Q8», not «… Q8 (2018–2023)». */
export const withoutYears = (name: string) => name.replace(/\s*\([^)]*\)$/, "");

export const CATALOG_RUSSIAN_PHRASES = [
  "запчасти Ауди",
  "купить запчасти на Ауди",
  "автозапчасти Ауди б/у",
  "оригинальные запчасти Audi",
];

/** `brandedModel` as brandedModelName gives it, e.g. «Audi Q7 4M (2015–2019)». */
export function modelRussianPhrases(brandedModel: string): string[] {
  const model = withoutYears(brandedModel);
  const spoken = model.replace(/^Audi\b/, "Ауди");
  return [`запчасти ${spoken}`, `купить запчасти на ${spoken}`, `запчасти ${model} б/у`];
}
