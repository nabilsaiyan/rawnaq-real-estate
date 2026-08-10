import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { site, whatsappHref } from "@/lib/site";
import { RawnaqMark, WhatsAppIcon, ArrowIcon } from "@/components/ui/icons";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = 2026;

  const navLinks = [
    { href: localePath(locale), label: dict.nav.home },
    { href: localePath(locale, "/portfolio"), label: dict.nav.portfolio },
    { href: localePath(locale, "/about"), label: dict.nav.about },
    { href: localePath(locale, "/contact"), label: dict.nav.contact },
  ];

  return (
    <footer className="relative grain overflow-hidden bg-pine text-paper">
      <div className="relative z-10 mx-auto max-w-[1600px] px-6 pt-20 pb-10 lg:px-12 lg:pt-28">
        {/* Oversized wordmark + tagline, asymmetric */}
        <div className="grid gap-10 border-b border-paper/15 pb-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="flex items-center gap-4">
              <RawnaqMark className="h-9 w-9 text-clay-soft" />
              <span className="font-display text-5xl leading-none text-paper sm:text-6xl">
                {dict.brand.wordmark}
              </span>
            </div>
            <p className="mt-7 max-w-md text-base leading-relaxed text-limestone/75">
              {dict.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-5 md:justify-self-end">
            <a
              href={whatsappHref(
                locale === "ar"
                  ? "مرحبًا رونق، أود مناقشة محفظة عقارية."
                  : "Hello Rawnaq, I would like to discuss a portfolio mandate.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 border border-paper/25 px-6 py-4 transition-colors hover:border-clay-soft hover:bg-paper/5"
            >
              <WhatsAppIcon className="h-5 w-5 text-clay-soft" />
              <span className="text-xs font-medium tracking-[0.14em] uppercase">
                {dict.contact.direct.whatsappCta}
              </span>
              <span className="nudge">
                <ArrowIcon className="mirror-rtl h-3 w-4" />
              </span>
            </a>
            <p className="mt-4 text-sm text-limestone/60">
              {dict.contact.direct.hoursValue}
            </p>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
          <FooterColumn title={dict.footer.navTitle}>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-limestone/75 transition-colors hover:text-paper"
                  >
                    <span className="link-rule pb-0.5">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title={dict.footer.servicesTitle}>
            <ul className="space-y-3">
              {dict.footer.services.map((service) => (
                <li key={service} className="text-sm text-limestone/75">
                  {service}
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title={dict.footer.officesTitle}>
            <ul className="space-y-4">
              {dict.contact.offices.items.map((office) => (
                <li key={office.city} className="text-sm text-limestone/75">
                  <span className="block text-paper">{office.city}</span>
                  <span className="block text-limestone/60">
                    {office.lines[1]}
                  </span>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title={dict.footer.contactTitle}>
            <ul className="space-y-3 text-sm text-limestone/75">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  dir="ltr"
                  className="transition-colors hover:text-paper ltr:block rtl:block rtl:text-end"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone}`}
                  dir="ltr"
                  className="transition-colors hover:text-paper block rtl:text-end"
                >
                  {site.phoneDisplay}
                </a>
              </li>
            </ul>
          </FooterColumn>
        </div>

        {/* Legal band */}
        <div className="border-t border-paper/15 pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-limestone/50">
            {dict.footer.demo}
          </p>
          <div className="mt-6 flex flex-col gap-4 text-xs text-limestone/50 sm:flex-row sm:items-center sm:justify-between">
            <p>{dict.footer.licence}</p>
            <p>
              © {year} {dict.brand.name}. {dict.footer.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="eyebrow mb-5 text-sage">{title}</h3>
      {children}
    </div>
  );
}
