import { Fragment } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { refundPolicyIntro, refundPolicySections, refundPolicyUpdated } from "@/data/refundPolicy";
import { siteConfig } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";
import { loc, telHref } from "@/lib/utils";
import { LegalPage } from "@/components/ui/LegalPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return buildMetadata({
    title: t("refundTitle"),
    description: t("refundDescription"),
    path: "/refund-policy",
    locale,
  });
}

/** How a donor gets money back. The text lives in src/data/refundPolicy.ts. */
export default async function RefundPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");
  const contact = await getTranslations("ContactPage");
  const { email, phone } = siteConfig.contact;

  return (
    <LegalPage title={t("refundTitle")}>
      <p>{loc(refundPolicyIntro, locale)}</p>
      {refundPolicySections.map((section) => (
        <Fragment key={section.id}>
          <h2>{loc(section.title, locale)}</h2>
          {section.body?.map((text) => <p key={text.ru}>{loc(text, locale)}</p>)}
          {section.list ? (
            <ul>
              {section.list.map((text) => <li key={text.ru}>{loc(text, locale)}</li>)}
            </ul>
          ) : null}
          {section.after?.map((text) => <p key={text.ru}>{loc(text, locale)}</p>)}
        </Fragment>
      ))}
      <h2>{t("refundContactTitle")}</h2>
      <ul>
        <li>
          {contact("emailLabel")}: <a href={`mailto:${email}`} className="break-words">{email}</a>
        </li>
        <li>
          {contact("phoneLabel")}: <a href={telHref(phone)} className="whitespace-nowrap">{phone}</a>
        </li>
      </ul>
      <p className="t-small text-muted">{loc(refundPolicyUpdated, locale)}</p>
    </LegalPage>
  );
}
