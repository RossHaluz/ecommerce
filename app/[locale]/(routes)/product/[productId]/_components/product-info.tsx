import { FC } from "react";
import { ProductDescription } from "./description/product-description";
import { ProductGallery } from "./gallery/product-gallery";
import { BuyBox } from "./buy-box/buy-box";
import { SoldBox } from "./buy-box/sold-box";
import { CompatibilityCard } from "./compatibility/compatibility-card";
import { ProductSpecs } from "./specs/product-specs";
import { StickyBuyBar } from "./buy-box/sticky-buy-bar";
import { CompactBuyRow } from "./buy-box/compact-buy-row";
import { ProductHeadline } from "./buy-box/product-headline";
import { TrustStrip } from "./buy-box/trust-strip";
import { MorePhotosCard } from "@/features/ask-price";
import { ChannelInvite } from "@/components/telegram-channel/channel-invite";
import type { Product } from "@/lib/types";
import type { ProductPassport } from "@/entities/product/model/product-passport";
import { productImageAlt } from "@/entities/product/model/product-image-alt";

interface ProductInfoProps {
  initialData: Product;
  /** H1 з моделлю — той самий текст, що й остання ланка хлібних крихт. */
  heading: string;
  /** In-stock parts shown inside «Продано»; empty for a product on sale. */
  soldAlternatives: Product[];
  /** Опис з даних товару (сервер складає його перекладачем сторінки). */
  passport: ProductPassport;
}

// Порожній блок (компонент повернув null) не має додавати проміжок.
const SLOT = "empty:hidden";

/**
 * Комп'ютер: дві незалежні колонки — висота однієї більше не лишає дірку в іншій.
 * Телефон: одна колонка в порядку макета (назва → фото → покупка → сумісність → характеристики → опис);
 * колонки там `contents`, а черговість задає `order`.
 */
const ProductInfo: FC<ProductInfoProps> = ({ initialData, heading, soldAlternatives, passport }) => (
  <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-6">
    <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-6">
      <div className={`order-1 flex flex-col gap-4 lg:gap-6 ${SLOT}`}>
        <ProductGallery
          images={initialData.images}
          alt={productImageAlt(initialData)}
          viewerFooter={initialData.isArchived ? undefined : <CompactBuyRow product={initialData} />}
        />
        {!initialData.isArchived && <MorePhotosCard product={initialData} />}
      </div>
      <div className={`order-3 ${SLOT}`}>
        <CompatibilityCard models={initialData.models ?? []} catalogNumber={initialData.catalog_number} />
      </div>
      <div className={`order-4 ${SLOT}`}>
        <ProductSpecs product={initialData} />
      </div>
      <div className={`order-5 ${SLOT}`}>
        <ProductDescription passport={passport} sellerNote={initialData.description} />
      </div>
      {/* Not under the buy box: the sticky box would slide over it. A sold part already invites inside SoldBox. */}
      {!initialData.isArchived && (
        <div className="order-6">
          <ChannelInvite placement="product" />
        </div>
      )}
    </div>
    {/* На комп'ютері колонка тягнеться на всю висоту лівої — інакше блоку покупки нікуди «прилипати». */}
    <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-6 lg:self-stretch">
      {/* Clarity: under the photo the H1 fell below a phone's first screen, and 43% of ad visitors left without scrolling. */}
      {!initialData.isArchived && (
        <div className="order-0 flex flex-col gap-2">
          <ProductHeadline product={initialData} heading={heading} />
          <TrustStrip />
        </div>
      )}
      {/* A sold part leads with where to go next: on a phone «Продано» comes before the photos. */}
      {/* «Купити» лишається на екрані, поки гортають фото й опис; у проданого блок зі схожими зависокий для цього. */}
      <div className={initialData.isArchived ? "order-first lg:order-none" : "order-2 lg:sticky lg:top-6"}>
        {initialData.isArchived ? (
          <SoldBox product={initialData} heading={heading} alternatives={soldAlternatives} />
        ) : (
          <BuyBox product={initialData} />
        )}
      </div>
    </div>
    {!initialData.isArchived && <StickyBuyBar product={initialData} />}
  </div>
);

export default ProductInfo;
