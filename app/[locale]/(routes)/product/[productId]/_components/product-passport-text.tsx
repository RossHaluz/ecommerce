/** Опис з даних товару — звичайний текст у HTML, щоб його бачили і покупець, і Google. */
export const ProductPassportText = ({ paragraphs }: { paragraphs: string[] }) => (
  <div className="flex flex-col gap-2 text-sm leading-6 text-[#484848]">
    {paragraphs.map((paragraph) => (
      <p key={paragraph} className="m-0">
        {paragraph}
      </p>
    ))}
  </div>
);
