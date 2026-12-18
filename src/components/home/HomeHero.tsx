import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { projectFigures, projectMeta } from "@/data/project";
import { loc } from "@/lib/utils";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowRightIcon, MapPinIcon } from "@/components/ui/icons";
import { ExpandingFacade, FacadeScrub } from "./HeroScenes";

/**
 * The opening, in the manner of a product page: one centered claim and two
 * actions, then the restored facade opening to full width, then the same
 * facade wiped from today to after as the visitor scrolls, then the figures
 * that size the building and the way into the full project.
 */
export async function HomeHero({ locale }: { locale: string }) {
  const t = await getTranslations("Home");
  const hero = await getTranslations("ProjectHero");
  const monument = await getTranslations("Monument");
  const unit = locale === "hy" ? "քմ" : "m²";
  const figures = projectFigures.slice(0, 3);

  return (
    <section aria-labelledby="hero-title" className="bg-canvas">
      <Container width="wide" className="pb-12 pt-12 text-center sm:pb-16 sm:pt-16 lg:pb-16 lg:pt-20">
        <p className="t-label text-accent-ink">{t("heroEyebrow")}</p>
        <h1 id="hero-title" className="t-hero mx-auto mt-5 max-w-[20ch] text-balance text-ink">
          {t("heroHeadline")}
        </h1>
        <p className="t-lead mx-auto mt-6 max-w-[46rem] text-muted">{t("heroSupporting")}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/donate" className={buttonClassName("support", "w-full sm:w-auto", "lg")}>
            {t("heroCtaSupport")}
            <ArrowRightIcon className="btn-arrow" />
          </Link>
          <Link href="/#work" className={buttonClassName("ghost", "w-full text-accent-ink hover:bg-transparent hover:underline sm:w-auto", "lg")}>
            {t("heroCtaWork")}
            <ArrowRightIcon className="btn-arrow" />
          </Link>
        </div>
      </Container>

      <ExpandingFacade alt={hero("imageAlt")} caption={loc(projectMeta.addressLine, locale)} />

      {/* The building's claim, said once and large, before the comparison. */}
      <Container width="wide" className="pb-6 pt-28 text-center sm:pt-36 lg:pt-44">
        <FadeIn>
          <h2 className="t-h1 mx-auto max-w-[30ch] text-balance text-ink">{hero("supportingEmphasis")}</h2>
        </FadeIn>
      </Container>

      <FacadeScrub
        before={{ alt: monument("altBefore"), label: monument("nowLabel"), caption: monument("captionBefore") }}
        after={{ alt: hero("imageAlt"), label: monument("afterLabel"), caption: monument("captionAfter") }}
      />

      {/* What the drawings size, and the way into the full project. */}
      <Container width="wide" className="pb-24 pt-8 sm:pb-32 lg:pb-40">
        <dl className="grid grid-cols-1 gap-12 text-center sm:grid-cols-3 sm:gap-6">
          {figures.map((figure, index) => (
            <FadeIn key={figure.id} delay={index * 0.08} className="flex flex-col">
              <dd className="t-figure order-1 text-ink">
                {figure.value}
                {figure.unit ? <span className="ml-1.5 text-[0.4em] font-medium tracking-normal text-muted">{unit}</span> : null}
              </dd>
              <dt className="t-body order-2 mt-3 text-muted">{loc(figure.label, locale)}</dt>
            </FadeIn>
          ))}
        </dl>
        <div className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="t-small flex items-center gap-2 text-muted">
            <MapPinIcon className="text-accent-ink" />
            {loc(projectMeta.addressLine, locale)}
          </p>
          <Link href="/simulation-center" className={buttonClassName("primary", undefined, "lg")}>
            {hero("secondaryCta")}
            <ArrowRightIcon className="btn-arrow" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
