/** Фрази, якими шукають деталь, — невеликими «чипами» внизу опису; порожній список не рендерить нічого. */
export const SearchPhrases = ({ title, phrases }: { title: string; phrases: string[] }) =>
  phrases.length ? (
    <div className="flex flex-wrap items-center gap-2 border-t border-[#EEEEEE] pt-3">
      <span className="text-xs text-[#6B6B6B]">{title}:</span>
      {phrases.map((phrase) => (
        <span key={phrase} className="rounded-full bg-[#F2F2F2] px-3 py-1 text-xs text-[#484848]">
          {phrase}
        </span>
      ))}
    </div>
  ) : null;
