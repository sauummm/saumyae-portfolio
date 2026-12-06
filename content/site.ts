import type { SiteConfig } from '@/types';

/**
 * NOTE on `phone`: surfaced publicly by request, for WhatsApp/call contact —
 * the `wa.me` and `tel:` hrefs below are derived from this one string rather
 * than duplicated as raw digits, so it only needs updating in one place.
 *
 * NOTE on `url`: the live Vercel production URL — swap this for a custom
 * domain later if one gets added; used for `metadataBase` in app/layout.tsx,
 * so OG images and canonical links stay correct as long as this matches.
 */
const phone = '+91-9599588492';

/**
 * The studio's public face. The site is "The Blueprint": you tell us what
 * you do and what you want, we draw the blueprint and build it. No personal
 * name is shown anywhere, so no link here carries one (the GitHub and
 * LinkedIn profiles are left out on purpose). The email is only ever used
 * as a mailto target, never printed on the page.
 */
export const site: SiteConfig = {
  name: 'The Blueprint',
  role: 'Software and agentic AI, drawn then built',
  tagline:
    'Tell us what you do and what you want. We turn it into a blueprint, then build it: production software end to end, and the agentic AI on top of it.',
  location: 'Hyderabad, India',
  email: 'saumyae12@icloud.com',
  phone,
  url: 'https://saumyae-portfolio.vercel.app',
  social: [
    { label: 'Email', href: 'mailto:saumyae12@icloud.com?subject=My%20blueprint', icon: 'mail' },
    { label: 'WhatsApp', href: `https://wa.me/${phone.replace(/\D/g, '')}`, icon: 'whatsapp' },
    { label: 'Call', href: `tel:${phone}`, icon: 'phone' },
  ],
  resume: {
    alt: 'Résumé (PDF)',
    status: 'placeholder',
    note: 'PDF version coming soon',
  },
};
