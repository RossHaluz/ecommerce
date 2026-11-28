/** Ручна примітка менеджера («ціна вказана без омивачів») — виділена, бо змінює те, що саме купують. */
export const SellerNote = ({ title, html }: { title: string; html: string }) => (
  <div className="rounded-lg border-l-4 border-[#C0092A] bg-[#FBF7F7] px-4 py-3">
    <p className="m-0 mb-1 text-xs font-extrabold uppercase tracking-wide text-[#C0092A]">{title}</p>
    {/* HTML з адмінки, як і раніше показувався опис товару. */}
    <div className="text-sm lg:text-[15px] leading-relaxed text-[#2E2E2E]" dangerouslySetInnerHTML={{ __html: html }} />
  </div>
);
