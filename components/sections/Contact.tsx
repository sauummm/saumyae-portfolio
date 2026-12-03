'use client';

import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { Section } from '@/components/ui/Section';
import { LinkButton } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { Magnetic } from '@/components/motion/Magnetic';
import { site } from '@/content/site';

// No form, on purpose: a mailto link opens the visitor's own mail client
// with a message already addressed to `site.email` — nothing to submit,
// nothing to fail server-side.
export function Contact() {
  const [user, domain] = site.email.split('@');

  return (
    <Section
      id="contact"
      title="Have a project *in mind?*"
      description="Tell me what you're building — I read every message and reply personally."
    >
      <Reveal y={50}>
        <div className="glass relative overflow-hidden rounded-[2.5rem] p-8 sm:p-12 lg:p-16">
          {/* Two slow light pools behind the glass. */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
            <motion.div
              className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-accent/40 blur-3xl"
              animate={{ x: [0, 80, 0], y: [0, 40, 0] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-accent-2/30 blur-3xl"
              animate={{ x: [0, -70, 0], y: [0, -40, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-palette-emerald opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-palette-emerald" />
              </span>
              Available for new projects
            </span>
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-accent-2" aria-hidden="true" />
              {site.location}
            </span>
          </div>

          {/* The address itself is the call to action — huge, with an
              underline that draws in on hover. */}
          <a
            href={`mailto:${site.email}`}
            className="group mt-12 inline-flex max-w-full flex-wrap items-end gap-x-4 break-all text-[clamp(1.9rem,6.2vw,5.25rem)] font-semibold leading-[1] tracking-[-0.045em] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="relative">
              {user}
              <span className="font-serif font-normal italic text-gradient-brand">@{domain}</span>
              <span
                className="absolute -bottom-2 left-0 h-[3px] w-full origin-left scale-x-0 rounded-full bg-linear-to-r from-accent via-accent-2 to-accent-3 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                aria-hidden="true"
              />
            </span>
            <span className="glass-chip mb-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45 sm:h-16 sm:w-16">
              <ArrowUpRight className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
            </span>
          </a>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <Magnetic>
              <LinkButton
                href={`https://wa.me/${site.phone.replace(/\D/g, '')}`}
                external
                variant="primary"
                size="lg"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </LinkButton>
            </Magnetic>
            <Magnetic>
              <LinkButton href={`tel:${site.phone}`} external variant="outline" size="lg">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {site.phone}
              </LinkButton>
            </Magnetic>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
