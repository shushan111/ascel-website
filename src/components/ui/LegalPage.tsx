import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Prose } from "@/components/ui/Prose";

/**
 * The privacy, terms and refund pages: one reading column on a paper sheet.
 * Pass `body` for a single paragraph, or children for structured text.
 */
export async function LegalPage({
  title,
  body,
  children,
}: {
  title: string;
  body?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-canvas pb-16 pt-4 md:pb-band md:pt-6">
      <Container width="wide">
        <Breadcrumbs items={[{ label: title }]} />
      </Container>
      <Container width="text" className="mt-8 md:mt-14">
        <h1 className="t-h1 text-balance text-ink">{title}</h1>
        <div className="card mt-8 p-6 sm:p-10">
          <Prose>
            {body ? <p>{body}</p> : null}
            {children}
          </Prose>
        </div>
      </Container>
    </div>
  );
}
