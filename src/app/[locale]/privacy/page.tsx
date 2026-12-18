import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/ui/LegalPage";
import { PolicyBody } from "@/components/ui/PolicyBody";
import { privacyIntro, privacySections, privacyUpdated } from "@/data/privacyPolicy";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return buildMetadata({
    title: t("privacyTitle"),
    description: t("privacyTitle"),
    path: "/privacy",
    locale,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");

  return (
    <LegalPage title={t("privacyTitle")}>
      <PolicyBody
        intro={privacyIntro}
        sections={privacySections}
        updated={privacyUpdated}
        contactTitle={t("legalContactTitle")}
        locale={locale}
      />
    </LegalPage>
  );
}
