import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { fundraising } from "@/data/fundraising";
import { getDonationOptions, hasDonationAmounts } from "@/data/donation";
import { cn, loc } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { DonateButtons } from "@/components/donate/DonateButtons";
import { FadeIn } from "@/components/motion/FadeIn";

/**
 * What a gift builds, as a bento of the six parts in build order. The roof,
 * which has to come first, is the one bronze tile; the restored facade and
 * the courtyard carry their own renders; the rest are set as type.
 */
const layout: Record<
  string,
  { span: string; image?: string; tone?: "accent" }
> = {
  roof: { span: "lg:col-span-2", tone: "accent" },
  restoration: {
    span: "lg:col-span-4",
    image: "/images/project/facade-after.webp",
  },
  lab: { span: "lg:col-span-3" },
  teaching: { span: "lg:col-span-3" },
  equipment: { span: "lg:col-span-2" },
  courtyard: { span: "lg:col-span-4", image: "/images/project/courtyard.webp" },
};

export async function HomeSupport({ locale }: { locale: string }) {
  const t = await getTranslations("DonateHome");
  const page = await getTranslations("DonatePage");
  const options = getDonationOptions();
  const showAmounts = hasDonationAmounts();
  const money = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: fundraising.currency,
    maximumFractionDigits: 0,
  });

  return (
    <Section id="support" tone="ink">
      <Container width="wide">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2 className="t-h1 text-balance text-on-dark">
            {t("categoriesTitle")}
          </h2>
          <p className="t-lead mt-6 text-on-dark/70">{t("body")}</p>
          <p className="t-small mt-3 text-on-dark/50">{t("bodySecond")}</p>
          <div className="mt-9 flex justify-center">
            <DonateButtons invert />
          </div>
        </FadeIn>

        <ol className="mt-16 grid gap-3 sm:grid-cols-2 md:mt-20 lg:grid-cols-6 lg:gap-4">
          {options.map((option, index) => {
            const spec = layout[option.id] ?? { span: "lg:col-span-3" };
            const area =
              option.area && option.area !== "—"
                ? `${option.area} ${page("areaUnit")}`
                : null;
            const cost =
              showAmounts && option.amount !== null
                ? money.format(option.amount)
                : null;
            const meta = [area, cost].filter(Boolean).join(" · ");
            const accent = spec.tone === "accent";

            return (
              <li
                key={option.id}
                className={cn(
                  "sm:col-span-1",
                  spec.image && "sm:col-span-2",
                  spec.span,
                )}
              >
                <FadeIn delay={(index % 3) * 0.06} className="h-full">
                  <div
                    className={cn(
                      "relative flex h-full min-h-[17rem] flex-col overflow-hidden rounded-lg p-7 sm:p-8",
                      accent
                        ? "bg-accent text-ink"
                        : "bg-night-soft text-on-dark",
                      spec.image && "min-h-[24rem] lg:min-h-[27rem]",
                    )}
                  >
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <span
                        className={cn(
                          "text-[0.9375rem] font-semibold tabular-nums",
                          accent ? "text-ink/70" : "text-accent-light",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {meta ? (
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 text-[0.8125rem] font-medium tabular-nums backdrop-blur-md",
                            accent
                              ? "bg-ink/10 text-ink"
                              : "bg-night/60 text-on-dark/85",
                          )}
                        >
                          {meta}
                        </span>
                      ) : null}
                    </div>
                    <div
                      className={cn(
                        "relative z-10",
                        spec.image ? "max-w-md" : "mt-auto",
                      )}
                    >
                      <p
                        className={cn(
                          "t-h3 mt-6",
                          accent ? "text-ink" : "text-on-dark",
                        )}
                      >
                        {loc(option.title, locale)}
                      </p>
                      <p
                        className={cn(
                          "t-small mt-3",
                          accent ? "text-ink/75" : "text-on-dark/65",
                        )}
                      >
                        {loc(option.description, locale)}
                      </p>
                    </div>
                    {spec.image ? (
                      <>
                        <Image
                          src={spec.image}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 60vw, 100vw"
                          className="object-cover object-bottom"
                        />
                        {/* Holds the copy legible over the upper part of the render. */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(38_36_32/0.94)_0%,rgb(38_36_32/0.78)_38%,rgb(38_36_32/0)_72%)]"
                        />
                      </>
                    ) : null}
                  </div>
                </FadeIn>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
