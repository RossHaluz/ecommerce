"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import { usePathname } from "@/i18n/routing";
import { LOCALES, LOCALE_HTML_LANG, LOCALE_LABELS } from "@/i18n/locales";
import { localeSwitchHref } from "@/lib/navigation/locale-switch-href";
import { cn } from "@/lib/utils";
import { switcherOptionClass } from "@/components/ui/switcher-option";

interface LanguageSwitcherProps {
  className?: string;
}

/** The localized `usePathname` returns the path without the language prefix, so every language's address is built from it. */
const LanguageSwitcherLinks = ({ className }: LanguageSwitcherProps) => {
  const locale = useLocale();
  const pathname = usePathname();
  const query = useSearchParams().toString();

  return (
    <div className={cn("flex items-center gap-2 text-xs font-semibold", className)}>
      {LOCALES.map((code) => (
        <Link
          key={code}
          href={localeSwitchHref(pathname, query, code)}
          hrefLang={LOCALE_HTML_LANG[code]}
          // The switcher sits in the header and footer of every page: prefetching each language version was wasted load.
          prefetch={false}
          aria-current={code === locale ? "true" : undefined}
          className={switcherOptionClass(code === locale)}
        >
          {code}
          <span className="sr-only"> {LOCALE_LABELS[code]}</span>
        </Link>
      ))}
    </div>
  );
};

/** `useSearchParams()` needs a Suspense boundary for static prerendering; without it here `next build` fails on every page. */
const LanguageSwitcher = (props: LanguageSwitcherProps) => (
  <Suspense fallback={null}>
    <LanguageSwitcherLinks {...props} />
  </Suspense>
);

export default LanguageSwitcher;
