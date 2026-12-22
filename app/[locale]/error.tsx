"use client";
import { startTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/** Один екран збою для всіх сторінок: мовою сторінки і з дорогою далі; текст винятку — лише в консоль. */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const t = useTranslations("errorPage");
  const common = useTranslations("common");
  const router = useRouter();

  useEffect(() => {
    console.error("Error boundary caught:", error);
  }, [error]);

  // reset() лише перемальовує клієнт; збій серверного компонента прибирає тільки новий запит.
  const retry = () =>
    startTransition(() => {
      router.refresh();
      reset();
    });

  return (
    <section className="container my-16 flex flex-col items-center gap-6 text-center">
      <h1 className="text-2xl font-bold text-[#484848]">{t("title")}</h1>
      <p className="max-w-xl text-[#484848]">{t("text")}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button type="button" onClick={retry}>
          {common("retry")}
        </Button>
        <Button asChild variant="outline">
          <Link href="/">{t("home")}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/categories">{t("catalog")}</Link>
        </Button>
      </div>
    </section>
  );
}
