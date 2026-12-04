export interface OfferIdSource {
  article?: string | null;
  product_name: string;
}

// The feed, Shopping and the GA4 events must name a part the same way, or remarketing cannot show it back.
export const merchantOfferId = ({ article, product_name }: OfferIdSource) => article?.trim() || product_name;
