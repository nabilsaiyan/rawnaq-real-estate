import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import { RawnaqMark } from "@/components/ui/icons";
import type { Dictionary } from "@/i18n";

export function Logo({
  locale,
  dict,
  tone = "ink",
  showDescriptor = true,
}: {
  locale: Locale;
  dict: Dictionary;
  tone?: "ink" | "paper";
  showDescriptor?: boolean;
}) {
  const isPaper = tone === "paper";

  return (
    <Link
      href={localePath(locale)}
      className="group inline-flex items-center gap-3"
      aria-label={dict.brand.name}
    >
      <RawnaqMark
        className={`h-7 w-7 shrink-0 transition-colors ${
          isPaper ? "text-sage group-hover:text-paper" : "text-clay"
        }`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-2xl leading-none ${
            isPaper ? "text-paper" : "text-ink"
          } ltr:tracking-[0.02em]`}
        >
          {dict.brand.wordmark}
        </span>
        {showDescriptor && (
          <span
            className={`mt-1 hidden text-[0.6rem] tracking-[0.24em] uppercase sm:block ${
              isPaper ? "text-sage" : "text-stone"
            }`}
          >
            {dict.brand.descriptor}
          </span>
        )}
      </span>
    </Link>
  );
}
