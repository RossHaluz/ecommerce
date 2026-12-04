import Section from "@/components/section";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates } from "@/lib/seo/alternates";
import { PolicySection, type PolicySectionContent } from "@/components/policy/policy-section";

interface PrivacyPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "privacy" });

  return {
    alternates: buildAlternates("/privacy", params.locale),
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

/** GA4 Google Signals and Customer Reviews require telling buyers what is collected and who gets it. */
const PrivacyPage = async ({ params }: PrivacyPageProps) => {
  setRequestLocale(params.locale);
  const t = await getTranslations("privacy");
  const sections = Object.values(t.raw("sections") as Record<string, PolicySectionContent>);

  return (
    <Section title={t("pageTitle")} titleAs="h1">
      <div className="flex max-w-[760px] flex-col gap-6">
        {sections.map((section) => (
          <PolicySection key={section.title} {...section} />
        ))}
      </div>
    </Section>
  );
};

export default PrivacyPage;
