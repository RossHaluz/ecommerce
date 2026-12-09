import { getTranslations } from "next-intl/server";
import type { Product } from "@/lib/types";
import { ProductStrip } from "../similar-products/product-strip";

/** Other units of the very same part: the buyer picks by price or by the photos' condition. */
export const ProductTwins = async ({ twins }: { twins: Product[] }) => {
  if (!twins.length) return null;
  const t = await getTranslations("product.twins");

  return (
    <section className="-mx-4 flex flex-col gap-3.5 bg-[#FFFDFD] py-5 lg:mx-0 lg:bg-transparent lg:py-6">
      <div className="flex flex-col gap-1 px-4 lg:px-0">
        <h2 className="m-0 text-lg font-extrabold text-[#2E2E2E] lg:text-[22px]">{t("title", { count: twins.length })}</h2>
        <p className="m-0 text-sm text-[#6B6B6B]">{t("hint")}</p>
      </div>
      <ProductStrip products={twins} />
    </section>
  );
};
