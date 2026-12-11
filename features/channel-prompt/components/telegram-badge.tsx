/** Блакитне коло з літачком — знак Telegram, який людина впізнає раніше, ніж прочитає текст. */
export const TelegramBadge = () => (
  <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#229ED9] lg:h-12 lg:w-12">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M21.5 4.2 2.9 11.4c-1 .4-1 1.6 0 1.9l4.6 1.5 1.8 5.6c.2.7 1.1.9 1.6.4l2.6-2.5 4.8 3.5c.6.4 1.4.1 1.6-.6l3.2-15.2c.2-1-.8-1.8-1.6-1.4Z"
        fill="#fff"
      />
      <path d="m8 14.5 9.5-7-7.6 8.4" stroke="#229ED9" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  </span>
);
