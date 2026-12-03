import type { Product } from "@/lib/types";

/** «Ще для Q8» правдиве лише тоді, коли кожна показана деталь підходить до Q8; інакше заголовок обіцяв би зайве. */
export function allFitModel(products: Pick<Product, "models">[], modelId: string): boolean {
  return products.length > 0 && products.every((product) => product.models?.some((link) => link.model?.id === modelId));
}
