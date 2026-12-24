// VIN: 17 знаків без I, O, Q, і літери, і цифри. Жоден OE-номер чи артикул такої довжини не має.
const VIN = /^(?=.*\d)(?=.*[A-HJ-NPR-Z])[A-HJ-NPR-Z0-9]{17}$/;

/** VIN, який покупець вписав у рядок пошуку (з пробілами чи без), або null. */
export const vinInQuery = (query: string) => {
  const compact = query.replace(/[\s-]/g, "").toUpperCase();
  return VIN.test(compact) ? compact : null;
};
