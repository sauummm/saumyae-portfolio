'use client';

import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { LinkButton } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { Magnetic } from '@/components/motion/Magnetic';
import { site } from '@/content/site';
import { usePathContent } from '@/components/path/PathProvider';

/**
 * The end of the journey: the blueprint behind the page has finished
 * drawing, and the visitor's own is one click away, written for the path
 * they chose. No form, on purpose: the
 * click opens their mail client with the brief already started.
 */
export function Contact() {
  const content = usePathContent();
  // The mail opens already addressed, with the chosen path's subject and the
  // questions its brief starts from. The address is never printed on the page.
  const brief = `mailto:${site.email}?subject=${encodeURIComponent(content.brief.subject)}&body=${encodeURIComponent(
    content.brief.questions
  )}`;
  // The sheet's title block, filled in for the visitor: theirs, waiting on the brief.
  const titleBlock = [
    { k: 'Project', v: content.brief.project },
    { k: 'Client', v: 'You' },
    { k: 'Status', v: 'Waiting for your brief' },
    { k: 'Sheet', v: '1 of 1' },
  ];

  return (
    <Section
      id="contact"
      title="Your blueprint is *a click away*"
      description="Tell us what you do and what you want. We reply with the next step, and the first lines of your blueprint."
    >
      <Reveal y={50}>
        <div className="glass relative overflow-hidden rounded-[2.5rem] p-8 sm:p-12 lg:p-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="glass-chip inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground">
              Taking on new blueprints
            </span>
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {site.location}
            </span>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:items-end">
            {/* The one click: huge, with an underline that draws in on hover. */}
            <a
              href={brief}
              className="group inline-flex max-w-full flex-wrap items-end gap-x-5 gap-y-3 text-[clamp(2.4rem,6.4vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="relative">
                Start your blueprint
                <span
                  className="absolute -bottom-2 left-0 h-[3px] w-full origin-left scale-x-0 rounded-full bg-foreground transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </span>
              <span className="glass-ink mb-1 flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45 sm:h-18 sm:w-18">
                <ArrowUpRight className="h-7 w-7" aria-hidden="true" />
              </span>
            </a>

            {/* A title block, as on the corner of every drawing. */}
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] border border-border text-sm">
              {titleBlock.map((row, i) => (
                <div key={row.k} className={i ? 'contents [&>*]:border-t [&>*]:border-border' : 'contents'}>
                  <dt className="border-r border-border px-4 py-2.5 text-muted-foreground">{row.k}</dt>
                  <dd className="px-4 py-2.5 font-medium text-foreground">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <Magnetic>
              <LinkButton href={`https://wa.me/${site.phone.replace(/\D/g, '')}`} external variant="primary" size="lg">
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
