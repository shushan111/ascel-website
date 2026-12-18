import { Fragment } from "react";
import { getTranslations } from "next-intl/server";
import type { LocalizedString } from "@/types";
import type { PolicySection } from "@/data/refundPolicy";
import { siteConfig } from "@/lib/config";
import { loc, telHref } from "@/lib/utils";

/**
 * The body every policy page shares: intro, sections, how to reach us and
 * the date it took effect. Used inside `LegalPage`.
 */
export async function PolicyBody({
  intro,
  sections,
  updated,
  contactTitle,
  locale,
}: {
  intro: LocalizedString;
  sections: PolicySection[];
  updated: LocalizedString;
  contactTitle: string;
  locale: string;
}) {
  const contact = await getTranslations("ContactPage");
  const { email, phone } = siteConfig.contact;

  return (
    <>
      <p>{loc(intro, locale)}</p>
      {sections.map((section) => (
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
      <h2>{contactTitle}</h2>
      <ul>
        <li>
          {contact("emailLabel")}: <a href={`mailto:${email}`} className="break-words">{email}</a>
        </li>
        <li>
          {contact("phoneLabel")}: <a href={telHref(phone)} className="whitespace-nowrap">{phone}</a>
        </li>
      </ul>
      <p className="t-small text-muted">{loc(updated, locale)}</p>
    </>
  );
}
