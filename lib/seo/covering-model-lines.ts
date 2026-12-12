import type { ModelLink } from "@/lib/types";

interface LineWithGenerations extends ModelLink {
  generations: { modelName: string }[];
}

/** Ряди, в яких є хоч одне з цих поколінь: де показані покоління Q7 — там є що показати й на /q7. */
export function coveringModelLines(models: readonly { modelName: string }[], lines: readonly LineWithGenerations[]): ModelLink[] {
  const present = new Set(models.map((model) => model.modelName));
  return lines
    .filter((line) => line.generations.some((generation) => present.has(generation.modelName)))
    .map(({ name, modelName }) => ({ name, modelName }));
}

/** Список моделей для перелінковки з рядами попереду: сторінка ряду — та, за яку змагаємося в пошуку. */
export const withModelLinesFirst = (models: readonly ModelLink[], lines: readonly LineWithGenerations[]): ModelLink[] => [
  ...coveringModelLines(models, lines),
  ...models,
];
