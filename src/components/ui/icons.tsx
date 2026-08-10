import type { SVGProps } from "react";

/**
 * Directional glyphs are drawn pointing to the LTR "forward" direction and
 * flipped in RTL by the `.mirror-rtl` utility, never by re-pointing the path.
 */
export function ArrowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 26 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden="true"
      {...props}
    >
      <path d="M0 8h24" />
      <path d="M17.5 1.5 24 8l-6.5 6.5" />
    </svg>
  );
}

export function ChevronIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 12 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      {...props}
    >
      <path d="m2 2 8 8-8 8" />
    </svg>
  );
}

export function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
      {...props}
    >
      <path d="M8 0v16M0 8h16" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.38-.27.3-1.04 1.01-1.04 2.47s1.07 2.86 1.22 3.06c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.6 2 2.18 6.42 2.18 11.86c0 1.74.46 3.44 1.32 4.94L2 22.5l5.85-1.53a9.8 9.8 0 0 0 4.19.94h.01c5.43 0 9.85-4.42 9.85-9.86A9.79 9.79 0 0 0 19 4.87 9.79 9.79 0 0 0 12.04 2Zm0 17.81h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.14 8.14 0 0 1-1.25-4.35c0-4.52 3.68-8.2 8.2-8.2a8.15 8.15 0 0 1 5.8 2.4 8.15 8.15 0 0 1 2.4 5.81c0 4.52-3.68 8.18-8.2 8.18Z" />
    </svg>
  );
}

/**
 * Rawnaq mark — a Najdi parapet silhouette. The stepped triangular crenellation
 * is the signature of traditional Riyadh mud-brick architecture; reduced to two
 * merlons it reads as both a roofline and a rising chart.
 */
export function RawnaqMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M2 22V10.2L7 2l5 8.2L17 2l5 8.2V22H2Z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M2 22V10.2L7 2l5 8.2L17 2l5 8.2V22"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M2 22h20" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
