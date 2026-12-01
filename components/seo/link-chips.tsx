import { Link } from "@/i18n/routing";

export interface LinkChip {
  href: string;
  label: string;
}

/** Заголовок і ряд посилань-«чипів»; порожній список не рендерить нічого. */
export const LinkChips = ({ title, links }: { title: string; links: LinkChip[] }) =>
  links.length ? (
    <section className="flex flex-col gap-3">
      <h2 className="text-[#484848] font-bold text-base">{title}</h2>
      <ul className="flex flex-wrap gap-2">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              prefetch={false}
              // 44px на телефоні: Clarity показав дотики між 32-піксельними чипами, що нічого не відкривали.
              className="inline-flex min-h-11 items-center rounded-[5px] border border-[#E2E2E2] bg-[#FFFDFD] px-3.5 text-sm text-[#484848] hover:border-[#c0092a] hover:text-[#c0092a] lg:min-h-9"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  ) : null;
