import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[1600px] flex-col justify-center px-6 py-40 lg:px-12">
      <span className="tnum font-display text-display-1 leading-none text-clay">
        404
      </span>
      <h1 className="mt-6 font-display text-display-2 text-ink">
        This asset is not on the mandate book.
      </h1>
      <p className="mt-6 max-w-md text-lg text-ink-soft">
        The page you asked for does not exist, or has been withdrawn from
        publication.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/en"
          className="inline-flex items-center gap-3 bg-pine px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase text-paper transition-colors hover:bg-clay"
        >
          English
        </Link>
        <Link
          href="/ar"
          className="inline-flex items-center gap-3 border border-ink/25 px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase text-ink transition-colors hover:border-ink"
        >
          العربية
        </Link>
      </div>
    </div>
  );
}
