import type { Product } from "@/lib/types";
import { SimilarCard } from "./similar-card";

/** Комп'ютер: сітка 4 в ряд (перші 8). Телефон: стрічка карток 160px, гортається пальцем. Без Swiper — лише CSS. */
export const ProductStrip = ({ products }: { products: Product[] }) => (
  <ul className="m-0 flex snap-x scroll-px-4 gap-2.5 overflow-x-auto px-4 pb-1 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-0 lg:[&>li:nth-child(n+9)]:hidden">
    {products.map((product) => (
      <li key={product.id} className="w-[160px] shrink-0 snap-start lg:w-auto">
        <SimilarCard product={product} />
      </li>
    ))}
  </ul>
);
