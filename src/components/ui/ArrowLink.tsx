import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "./icons";

/**
 * The arrow travels toward the reading end of the line — right in English,
 * left in Arabic — by mirroring the glyph and inverting the hover translation.
 */
export function ArrowLink({
  href,
  children,
  tone = "ink",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "ink" | "paper" | "clay";
  className?: string;
}) {
  const toneClass = {
    ink: "text-ink hover:text-clay",
    paper: "text-paper/80 hover:text-paper",
    clay: "text-clay hover:text-clay-deep",
  }[tone];

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-sm font-medium tracking-[0.08em] uppercase transition-colors ${toneClass} ${className}`}
    >
      <span className="link-rule pb-1">{children}</span>
      <span className="nudge">
        <ArrowIcon className="mirror-rtl h-3 w-5" />
      </span>
    </Link>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "paper";
  className?: string;
}) {
  const variants = {
    solid:
      "bg-pine text-paper hover:bg-clay border border-pine hover:border-clay",
    outline:
      "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
    paper:
      "border border-paper/35 text-paper hover:bg-paper hover:text-pine hover:border-paper",
  }[variant];

  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-3 px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase pressable transition-[background-color,border-color,color] duration-200 ease-out ${variants} ${className}`}
    >
      {children}
      <span className="nudge">
        <ArrowIcon className="mirror-rtl h-3 w-4" />
      </span>
    </Link>
  );
}
