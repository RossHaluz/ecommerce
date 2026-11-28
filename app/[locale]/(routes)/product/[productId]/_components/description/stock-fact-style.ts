import { Clock3, PackageCheck, PackageX, type LucideIcon } from "lucide-react";
import type { StockState } from "@/entities/product/model/product-passport";
import type { FactTone } from "./description-fact";

/** Як виглядає рядок наявності: зелена «є», жовтий годинник «під замовлення», сіра «продано». */
export const STOCK_FACT_STYLE: Record<StockState, { icon: LucideIcon; tone: FactTone }> = {
  inStock: { icon: PackageCheck, tone: "positive" },
  onOrder: { icon: Clock3, tone: "waiting" },
  sold: { icon: PackageX, tone: "muted" },
};
