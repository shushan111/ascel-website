import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getIntroMetrics } from "@/data/metrics";
import { loc } from "@/lib/utils";
import { projectMeta } from "@/data/project";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/icons";

/**
 * The first screen is the organisation at work: a real course, real doctors,
 * real instruments. The proof — what the work adds up to — rides on a panel
 * across the hero's lower edge, so the claim and its evidence are read
 * together instead of a screen apart.
 */
export async function HomeHero({ locale }: { locale: string }) {
  const t = await getTranslations("Home");
  const project = await getTranslations("ProjectHero");
  const metrics = getIntroMetrics();

  return (
    <>
      {/* Two halves of one first screen: the claim and the actions on the
          page's own ground, and what a gift builds — the restored monument in
          its city — running to the right edge. Photos never carry text. */}
      <section className="grid bg-canvas lg:min-h-[min(calc(100svh-var(--header-h)-2.5rem),48rem)] lg:grid-cols-2">
        <div className="flex items-center px-5 pb-10 pt-10 sm:px-6 sm:pt-14 md:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-88rem)/2+2rem))] lg:pr-12 xl:pr-16">
          <div className="max-w-[40rem]">
            <p className="t-eyebrow text-accent-ink">{t("heroEyebrow")}</p>
            <h1 className="t-hero mt-5 text-balance text-ink">{t("heroHeadline")}</h1>
            <p className="t-body mt-6 text-body">{t("heroSupporting")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/donate" className={buttonClassName("support", undefined, "lg")}>
                {t("heroCtaSupport")}
                <ArrowRightIcon className="btn-arrow" />
              </Link>
              <Link href="/#work" className={buttonClassName("secondary", undefined, "lg")}>
                {t("heroCtaWork")}
              </Link>
            </div>
          </div>
        </div>

        <figure className="relative min-h-[18rem] sm:min-h-[26rem] lg:min-h-0">
          <Image
            src="/images/project/facade-after.webp"
            alt={project("imageAlt")}
            fill
            priority
            quality={85}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[55%_70%]"
          />
          <figcaption className="absolute bottom-0 left-0 bg-night px-4 py-2.5 text-[0.84375rem] font-medium text-on-dark sm:px-5">
            {loc(projectMeta.addressLine, locale)}
          </figcaption>
        </figure>
      </section>

      {metrics.length ? (
        <section aria-labelledby="proof-title" className="relative z-10 bg-canvas pb-4 pt-10 lg:pt-12">
          <Container width="wide">
            <div className="grid gap-8 border-y border-ink/80 py-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-10">
              <div className="lg:col-span-4">
                <p className="t-eyebrow text-muted">{t("proofEyebrow")}</p>
                <h2 id="proof-title" className="t-h3 mt-3 max-w-xs text-balance text-ink">
                  {t("proofTitle")}
                </h2>
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4 lg:col-span-8">
                {metrics.map((metric) => (
                  <div key={metric.id} className="flex flex-col justify-start self-start border-l-2 border-accent pl-4 sm:pl-5">
                    <dt className="t-small order-2 mt-2 text-muted">{loc(metric.label, locale)}</dt>
                    <dd className="t-figure order-1 text-ink">{metric.display}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
