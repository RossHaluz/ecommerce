import type { Model, ModelLink } from "@/lib/types";

// Продажів по моделях API не віддає, тож список — рішення магазину. Ведемо на сторінки рядів (/q7 — усі покоління):
// футер є на кожній сторінці, і саме ці сторінки мають змагатися за «запчастини audi q7».
export const POPULAR_MODEL_LINES = ["q7", "q5", "q8", "a6", "a7", "a8"] as const;

// Бекенд віддає сторінку ряду лише для двох і більше поколінь — з одним посилання вело б на 404.
const MIN_GENERATIONS = 2;

export const pickPopularModelLines = (models: readonly Pick<Model, "modelName">[]): ModelLink[] =>
  POPULAR_MODEL_LINES.filter(
    (line) => models.filter((model) => model.modelName.startsWith(`${line}-`)).length >= MIN_GENERATIONS,
  ).map((line) => ({ modelName: line, name: line.toUpperCase() }));
