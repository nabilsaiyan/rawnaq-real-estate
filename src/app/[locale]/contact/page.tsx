import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { site, whatsappHref } from "@/lib/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal, RevealClip } from "@/components/ui/Reveal";
import { WhatsAppIcon, ArrowIcon } from "@/components/ui/icons";
import { siteImages } from "@/data/siteImages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.metadata.contact.title,
    description: dict.metadata.contact.description,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: { en: "/en/contact", ar: "/ar/contact" },
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);
  const contact = dict.contact;

  const whatsappMessage =
    typedLocale === "ar"
      ? "مرحبًا رونق، أود مناقشة محفظة عقارية."
      : "Hello Rawnaq, I would like to discuss a portfolio mandate.";

  return (
    <>
      <header className="mx-auto max-w-[1600px] px-6 pt-40 pb-16 lg:px-12 lg:pt-52 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-clay" />
              <span className="eyebrow text-stone">{contact.eyebrow}</span>
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-8">
            <h1 className="font-display text-display-1 text-ink">
              {contact.title}
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {contact.lead}
            </p>
          </Reveal>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-6 pb-24 lg:px-12 lg:pb-32">
        <div className="grid gap-16 border-t border-ink/15 pt-16 lg:grid-cols-12 lg:gap-12">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <h2 className="mb-10 font-display text-display-3 text-ink">
              {contact.form.title}
            </h2>
            <ContactForm dict={dict} />
          </Reveal>

          {/* Direct channels */}
          <Reveal delay={100} className="lg:col-span-4 lg:col-start-9">
            <h2 className="eyebrow text-stone">{contact.direct.title}</h2>

            <a
              href={whatsappHref(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 flex items-start gap-5 border border-ink/15 bg-paper p-6 transition-colors hover:border-clay"
            >
              <WhatsAppIcon className="mt-1 h-6 w-6 shrink-0 text-clay" />
              <span className="flex-1">
                <span className="block text-base font-medium text-ink">
                  {contact.direct.whatsappTitle}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-stone">
                  {contact.direct.whatsappBody}
                </span>
                <span className="mt-4 inline-flex items-center gap-3 text-xs tracking-[0.14em] uppercase text-clay">
                  {contact.direct.whatsappCta}
                  <span className="nudge">
                    <ArrowIcon className="mirror-rtl h-3 w-4" />
                  </span>
                </span>
                <span className="mt-3 block text-xs text-stone-light">
                  {contact.direct.whatsappNote}
                </span>
              </span>
            </a>

            <dl className="mt-10 border-t border-ink/15">
              <ContactRow label={contact.direct.emailTitle}>
                <a
                  href={`mailto:${site.email}`}
                  dir="ltr"
                  className="text-ink transition-colors hover:text-clay rtl:text-end"
                >
                  {site.email}
                </a>
              </ContactRow>
              <ContactRow label={contact.direct.phoneTitle}>
                <a
                  href={`tel:${site.phone}`}
                  dir="ltr"
                  className="tnum text-ink transition-colors hover:text-clay rtl:text-end"
                >
                  {contact.direct.phoneValue}
                </a>
              </ContactRow>
              <ContactRow label={contact.direct.hoursTitle}>
                <span className="text-ink">{contact.direct.hoursValue}</span>
              </ContactRow>
            </dl>
          </Reveal>
        </div>
      </div>

      {/* Offices */}
      <section className="border-t border-ink/15 bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 py-20 lg:px-12 lg:py-28">
          <h2 className="eyebrow text-stone">{contact.offices.title}</h2>

          <div className="mt-12 grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-3">
            {contact.offices.items.map((office, i) => (
              <Reveal
                key={office.city}
                delay={i * 80}
                className="bg-paper p-8 lg:p-10"
              >
                <span className="tnum text-xs text-stone">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-display-3 text-ink">
                  {office.city}
                </h3>
                <p className="mt-2 text-xs tracking-[0.12em] uppercase text-clay">
                  {office.role}
                </p>
                <address className="mt-6 space-y-1 text-sm leading-relaxed text-ink-soft not-italic">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={`tel:${office.phone.replace(/\s/g, "")}`}
                  dir="ltr"
                  className="tnum mt-5 block text-sm text-stone transition-colors hover:text-clay rtl:text-end"
                >
                  {office.phone}
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <figure className="mt-14">
              <RevealClip className="relative aspect-21/9 w-full overflow-hidden bg-limestone">
                <Image
                  src={siteImages.contactAerial.src}
                  alt={contact.offices.mapAlt}
                  fill
                  sizes="100vw"
                  className="parallax object-cover"
                />
              </RevealClip>
              <figcaption className="mt-4 flex items-center gap-4 text-sm text-stone">
                <span className="h-px w-10 bg-clay" />
                {contact.offices.mapCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink/12 py-4 text-sm">
      <dt className="text-stone">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
