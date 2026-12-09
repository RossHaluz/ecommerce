import { FC } from "react";
import { getTranslations } from "next-intl/server";
import type { Product } from "@/lib/types";
import { ProductStrip } from "./product-strip";

interface SimilarProductsProps {
  similarProducts: Product[];
  /** «Q8 (2018–2023)», коли товар під одну модель: «Ще для Audi …» конкретніше за «можуть зацікавити». */
  model?: string;
}

const SimilarProducts: FC<SimilarProductsProps> = async ({ similarProducts, model }) => {
  if (!similarProducts?.length) return null;
  const t = await getTranslations("product");

  return (
    <section className="-mx-4 flex flex-col gap-3.5 bg-[#FFFDFD] py-5 lg:mx-0 lg:bg-transparent lg:py-6">
      <h2 className="m-0 px-4 text-lg font-extrabold text-[#2E2E2E] lg:px-0 lg:text-[22px]">
        {model ? t("similarForModel", { model }) : t("similar")}
      </h2>
      <ProductStrip products={similarProducts} />
    </section>
  );
};

export default SimilarProducts;
