import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";

/**
 * The opening block for every inner page (redesign v2). The page's name sits
 * large on the stone ground under the translucent header, the way the home
 * page opens: breadcrumbs, eyebrow and a large title on the left, the
 * intro on the right.
 *
 * Everything built for a light ground — status badges (`meta`), buttons
 * (`actions`) and a facts panel (`aside`) — sits on the page's own ground
 * directly under the band.
 *
 * `tone` is kept for compatibility; the band is the same on every page.
 */
export async function PageHeader({
  breadcrumbs,
  eyebrow,
  meta,
  title,
  intro,
  actions,
  aside,
  className,
}: {
  breadcrumbs?: Crumb[];
  eyebrow?: string;
  meta?: React.ReactNode;
  title: string;
  intro?: string;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  tone?: "canvas" | "paper";
  className?: string;
}) {
  const hasBelow = Boolean(meta || actions || aside);

  return (
    <header className={cn("bg-canvas", hasBelow ? "pb-12 md:pb-16" : "", className)}>
      <div className="bg-canvas">
        <Container
          width="wide"
          className="pb-12 pt-5 md:pb-16 md:pt-7"
        >
          {breadcrumbs ? (
            <Breadcrumbs
              items={breadcrumbs}
              className="text-muted"
            />
          ) : null}
          <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12", breadcrumbs ? "mt-8 md:mt-14" : "mt-6 md:mt-12")}>
            <div className="lg:col-span-7">
              {eyebrow ? <p className="t-label mb-5 text-accent-ink">{eyebrow}</p> : null}
              <h1 className="t-display text-balance text-ink">{title}</h1>
            </div>
            {intro ? (
              <div className={cn("lg:col-span-5", Boolean(aside) && "lg:hidden")}>
                <p className="t-lead text-muted">{intro}</p>
              </div>
            ) : null}
          </div>
        </Container>
      </div>

      {hasBelow ? (
        <Container width="wide" className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className={cn("pt-8 md:pt-10", aside ? "lg:col-span-7" : "lg:col-span-12")}>
            {intro && aside ? <p className="t-lead hidden max-w-(--measure) text-muted lg:block">{intro}</p> : null}
            {meta ? <div className={cn("flex flex-wrap items-center gap-2", Boolean(intro && aside) && "lg:mt-6")}>{meta}</div> : null}
            {actions ? <div className={cn("flex flex-wrap gap-3", Boolean(meta || (intro && aside)) && "mt-6")}>{actions}</div> : null}
          </div>
          {aside ? (
            <div className="pt-8 md:pt-10 lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9">{aside}</div>
          ) : null}
        </Container>
      ) : null}
    </header>
  );
}
