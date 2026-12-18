import { getTranslations } from "next-intl/server";
import { getIntroMetrics } from "@/data/metrics";
import { loc } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";

/**
 * The work in figures, set as large as the page allows: the proof that the
 * organisation behind the building already trains surgeons and nurses.
 */
export async function ProofBand({ locale }: { locale: string }) {
  const t = await getTranslations("Home");
  const metrics = getIntroMetrics();
  if (!metrics.length) return null;

  return (
    <Section tone="paper" labelledBy="proof-title">
      <Container width="wide">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="t-label text-accent-ink">{t("proofEyebrow")}</p>
          <h2 id="proof-title" className="t-h1 mt-4 text-balance text-ink">
            {t("proofTitle")}
          </h2>
        </FadeIn>
        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 text-center md:mt-20 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <FadeIn key={metric.id} delay={index * 0.07} className="flex flex-col">
              <dd className="t-figure order-1 text-ink">{metric.display}</dd>
              <dt className="t-body order-2 mx-auto mt-4 max-w-[16rem] text-muted">{loc(metric.label, locale)}</dt>
            </FadeIn>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
