/**
 * Умови повернення для Google — ті самі, що на сторінці /returns (рішення власника 2026-11-28): 14 днів, поштою;
 * передумали чи не підійшла — пересилку назад оплачує покупець, дефект чи не та деталь — магазин.
 * Змінюються разом зі сторінкою /returns, інакше Google бачить розбіжність.
 */
export const MERCHANT_RETURN_POLICY = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "UA",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: 14,
  returnMethod: "https://schema.org/ReturnByMail",
  returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
  customerRemorseReturnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
  itemDefectReturnFees: "https://schema.org/FreeReturn",
} as const;
