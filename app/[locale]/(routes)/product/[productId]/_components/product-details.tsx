"use client";
import { FC } from "react";
import ProductNavigation from "./product-navagation";
import ProductDesc from "./product-desc";
import { ProductPassportText } from "./product-passport-text";

interface ProductDetailsProps {
  initialData: {
    description?: string;
  };
  /** Опис з даних товару; ручний опис менеджера, якщо є, іде першим. */
  passport: string[];
}

const ProductDetails: FC<ProductDetailsProps> = ({ initialData, passport }) => {
  const { description } = initialData;

  if (!description && !passport.length) return null;

  return (
    <div className="flex flex-col gap-[15px]">
      <ProductNavigation />
      {description && <ProductDesc description={description} />}
      {passport.length > 0 && <ProductPassportText paragraphs={passport} />}
    </div>
  );
};

export default ProductDetails;
