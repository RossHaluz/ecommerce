import { isAudiModel } from "@/lib/seo/model-brand";
import { formatModelName } from "@/lib/seo/format-model-name";
import { buildProductHeading, productTitle, type ProductHeadingSource } from "./product-heading";

export interface MerchantTitleSource extends ProductHeadingSource {
  catalog_number?: string | null;
}

// Google Shopping rejects a title over 150 characters.
const MAX_LENGTH = 150;
const MAX_MODELS = 3;

/** «Q7 4M (2015–2019)» and «Q7 4M (2020–2024)» are one family to a buyer: «Q7 4M». */
const audiFamilies = (models: MerchantTitleSource["models"] = []) => {
  const names = models.map((item) => item.model?.name).filter((name): name is string => Boolean(name) && isAudiModel(name!));
  const families = names.map((name) => productTitle(formatModelName(name).replace(/\s*\(.*\)$/, "")));
  return families.filter((family, index) => families.indexOf(family) === index).slice(0, MAX_MODELS);
};

const withModels = (heading: string, models: MerchantTitleSource["models"]) => {
  if (/audi/i.test(heading)) return heading;
  const families = audiFamilies(models);
  return families.length ? `${heading} для Audi ${families.join(" / ")}` : heading;
};

const withPartNumber = (title: string, partNumber: string) =>
  partNumber && !title.toUpperCase().includes(partNumber.toUpperCase()) ? `${title} ${partNumber}` : title;

/**
 * The Shopping title: the page heading, Audi models when the part fits several, then the OE number — Google matches
 * a search to the title, and buyers search by «деталь + модель» or by the number off their old part.
 */
export function merchantTitle(product: MerchantTitleSource) {
  const title = withPartNumber(withModels(buildProductHeading(product), product.models), product.catalog_number?.trim() ?? "");
  return title.length > MAX_LENGTH ? title.slice(0, MAX_LENGTH).trimEnd() : title;
}
