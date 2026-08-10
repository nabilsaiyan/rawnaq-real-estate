"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ArrowIcon } from "@/components/ui/icons";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname() || "";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { href: localePath(locale), label: dict.nav.home, index: "01" },
    { href: localePath(locale, "/portfolio"), label: dict.nav.portfolio, index: "02" },
    { href: localePath(locale, "/about"), label: dict.nav.about, index: "03" },
    { href: localePath(locale, "/contact"), label: dict.nav.contact, index: "04" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll lock plus Escape-to-close while the overlay owns the viewport.
  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === localePath(locale) ? pathname === href : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-300 ease-out ${
          scrolled ? "py-3" : "py-6"
        }`}
      >
        {/* A translucent material rather than an opaque bar, and a scroll edge
            rather than a 1px rule: the blur is masked so it dissolves where it
            meets the content instead of drawing a hard line across the page. */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 -z-10 h-[calc(100%+1.75rem)] bg-bone/70 backdrop-blur-xl transition-opacity duration-300 ease-out [mask-image:linear-gradient(to_bottom,black_0,black_68%,transparent_100%)] ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-6 lg:px-12">
          <Logo locale={locale} dict={dict} />

          <nav
            className="hidden items-center gap-9 lg:flex"
            aria-label={dict.nav.menu}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`group relative text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                  isActive(link.href)
                    ? "text-ink"
                    : "text-stone hover:text-ink"
                }`}
              >
                <span className="link-rule pb-1">{link.label}</span>
                {isActive(link.href) && (
                  <span className="absolute -bottom-1 inset-x-0 h-px bg-clay" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher locale={locale} label={dict.nav.languageSwitch} />

            <Link
              href={localePath(locale, "/contact")}
              className="pressable group hidden items-center gap-3 bg-pine px-6 py-3 text-[0.7rem] font-medium tracking-[0.14em] uppercase text-paper transition-colors hover:bg-clay md:inline-flex"
            >
              {dict.nav.cta}
              <span className="nudge">
                <ArrowIcon className="mirror-rtl h-3 w-4" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={dict.nav.menu}
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-ink lg:hidden"
            >
              <span className="flex flex-col gap-[5px]">
                <span className="block h-px w-5 bg-current" />
                <span className="block h-px w-5 bg-current" />
                <span className="block h-px w-3 bg-current ltr:self-start rtl:self-end" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-pine transition-[opacity,visibility] duration-400 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col px-6 py-6">
          <div className="flex items-center justify-between">
            <Logo locale={locale} dict={dict} tone="paper" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={dict.nav.close}
              className="flex h-11 w-11 items-center justify-center border border-paper/25 text-paper"
            >
              <span className="relative block h-4 w-4">
                <span className="absolute top-1/2 left-0 block h-px w-4 rotate-45 bg-current" />
                <span className="absolute top-1/2 left-0 block h-px w-4 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <nav
            className="mt-16 flex flex-1 flex-col gap-2"
            aria-label={dict.nav.menu}
          >
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="group flex items-baseline gap-5 border-b border-paper/12 py-5"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span className="tnum text-xs text-sage">{link.index}</span>
                <span className="font-display text-4xl text-paper transition-colors group-hover:text-clay-soft">
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-8 flex items-center justify-between gap-4">
            <LanguageSwitcher
              locale={locale}
              tone="paper"
              label={dict.nav.languageSwitch}
            />
            <Link
              href={localePath(locale, "/contact")}
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-3 border border-paper/35 px-6 py-3 text-[0.7rem] font-medium tracking-[0.14em] uppercase text-paper"
            >
              {dict.nav.cta}
              <ArrowIcon className="mirror-rtl h-3 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
