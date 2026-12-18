import { siteConfig } from "@/lib/config";
import { loc, telHref } from "@/lib/utils";
import { projectMeta } from "@/data/project";
import { Container } from "@/components/ui/Container";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { LanguageSwitcher } from "./LanguageSwitcher";

/**
 * The thin institutional bar above the masthead: where the center is, how to
 * reach it, and the language. It scrolls away; the masthead below stays.
 * Desktop only — the mobile menu already carries all three.
 */
export function UtilityBar({ locale }: { locale: string }) {
  const link =
    "inline-flex min-h-9 items-center gap-2 text-[0.84375rem] text-on-dark/70 transition-colors duration-200 hover:text-on-dark";

  return (
    <div className="hidden bg-night text-on-dark lg:block">
      <Container width="wide" className="flex h-10 items-center gap-6">
        <p className="inline-flex items-center gap-2 text-[0.84375rem] text-on-dark/70">
          <MapPinIcon className="h-3.5 w-3.5 text-accent-light" />
          {loc(projectMeta.addressLine, locale)}
        </p>
        <a href={telHref(siteConfig.contact.phone)} className={link}>
          <PhoneIcon className="h-3.5 w-3.5 text-accent-light" />
          {siteConfig.contact.phone}
        </a>
        <a href={`mailto:${siteConfig.contact.email}`} className={link}>
          <MailIcon className="h-3.5 w-3.5 text-accent-light" />
          {siteConfig.contact.email}
        </a>
        <div className="ml-auto [&>div>button]:text-on-dark/80 [&>div>button:hover]:bg-night-soft [&>div>button:hover]:text-on-dark [&>div>button>svg]:text-on-dark/60">
          <LanguageSwitcher variant="menu" />
        </div>
      </Container>
    </div>
  );
}
