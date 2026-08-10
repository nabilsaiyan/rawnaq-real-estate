/** Single source of truth for agency-level constants used across the site. */
export const site = {
  name: "Rawnaq",
  domain: "rawnaq-demo.vercel.app",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rawnaq-demo.vercel.app",
  email: "partners@rawnaq.example",
  phone: "+966110000000",
  phoneDisplay: "+966 11 000 0000",
  /** Digits only — required by the wa.me click-to-chat format. */
  whatsapp: "966110000000",
  founded: 2011,
} as const;

/**
 * WhatsApp click-to-chat. wa.me expects the number in international format
 * with no plus sign or separators, and the message URL-encoded.
 */
export function whatsappHref(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
