import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/ui/LegalPage";
import { PolicyBody } from "@/components/ui/PolicyBody";
import { termsIntro, termsSections, termsUpdated } from "@/data/terms";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return buildMetadata({
    title: t("termsTitle"),
    description: t("termsTitle"),
    path: "/terms",
    locale,
  });
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");

  return (
    <LegalPage title={t("termsTitle")}>
      <PolicyBody
        intro={termsIntro}
        sections={termsSections}
        updated={termsUpdated}
        contactTitle={t("legalContactTitle")}
        locale={locale}
      />
    </LegalPage>
  );
}
