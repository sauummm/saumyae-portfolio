'use client';

import { useRef } from 'react';
import { ArrowDownRight, ArrowRight, FileText, Mail } from 'lucide-react';
import { motion, useScroll, type Variants } from 'motion/react';
import { Button, LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Marquee } from '@/components/fx/Marquee';
import { Magnetic } from '@/components/motion/Magnetic';
import { LandingName } from '@/components/hero/LandingName';
import { RoleCycler } from '@/components/hero/RoleCycler';
import { LocalClock } from '@/components/hero/LocalClock';
import { site } from '@/content/site';
import { skills } from '@/content/skills';

// Pulled verbatim from real results in content/projects.ts — no invented numbers.
const stats = [
  { value: '92%', unit: 'mAP', label: 'Real-time detection accuracy' },
  { value: '~30%', unit: 'faster', label: 'Query response after optimization' },
  { value: '100%', unit: 'offline', label: 'Zero-data-egress RAG pipeline' },
  { value: 'Live', unit: 'in prod', label: 'Enterprise tool in active use' },
];

// Real work only — see content/projects.ts / content/services.ts.
const phrases = [
  'enterprise .NET APIs',
  'Angular & React frontends',
  'offline RAG pipelines',
  'real-time vision systems',
  'agentic AI workflows',
];

const marqueeItems = skills
  .filter((group) => ['Languages', 'Frameworks', 'Agentic AI'].includes(group.category))
  .flatMap((group) => group.items)
  .filter((item) => item.length <= 22);

// Everything below the name waits for the letters to land (~1.4s), then
// rises in as a staggered group.
const rise: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 1.45 } },
};
const riseItem: Variants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * Full-bleed intro, not a `Section` — it's the page's top, not an anchored
 * nav destination, so it skips Section's id/scroll-mt/header shape.
 */
export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const [first, ...rest] = site.name.split(' ');
  const last = rest.join(' ');

  return (
    <section ref={heroRef} className="relative flex min-h-svh flex-col overflow-hidden pt-28 sm:pt-32">
      <Container className="relative max-w-7xl">
        {/* Meta row — reads like a magazine masthead. */}
        <motion.div
          className="mb-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground sm:mb-10"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-palette-emerald opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-palette-emerald" />
            </span>
            <span className="font-sans text-xs font-medium">Available for new projects</span>
          </span>
          <span>
            Hyderabad · <LocalClock />
          </span>
        </motion.div>

        <LandingName first={first} last={last} progress={scrollYProgress} />

        <motion.div
          className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-12 lg:gap-8"
          variants={rise}
          initial="hidden"
          animate="visible"
        >
          {/* Intro panel */}
          <motion.div variants={riseItem} className="glass glass-spot rounded-[2rem] p-7 sm:p-9 lg:col-span-7">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{site.role}</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/85 sm:text-xl">{site.tagline}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <LinkButton href="#projects" size="lg">
                  View the work
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </Magnetic>
              <Magnetic>
                <LinkButton href="#contact" variant="outline" size="lg">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Get in touch
                </LinkButton>
              </Magnetic>

              {/* Honesty rule: no src yet means no dead download link — a visibly
                  disabled affordance instead, same pattern as CaseStudy's links. */}
              {site.resume.status === 'ready' && site.resume.src ? (
                <LinkButton href={site.resume.src} external variant="ghost" size="lg">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Résumé
                </LinkButton>
              ) : (
                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  disabled
                  aria-disabled="true"
                  title={site.resume.note ?? 'Résumé coming soon'}
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Résumé
                </Button>
              )}
            </div>
          </motion.div>

          {/* Cycler + stats */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <motion.div variants={riseItem} className="glass glass-spot rounded-[2rem] p-7 sm:p-8">
              <p className="text-lg text-muted-foreground" aria-hidden="true">
                I build
              </p>
              <p className="mt-1 font-serif text-[clamp(1.7rem,2.6vw,2.6rem)] italic leading-tight [perspective:600px]">
                <RoleCycler phrases={phrases} />
              </p>
            </motion.div>

            <motion.dl variants={riseItem} className="grid grid-cols-2 gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-chip glass-spot relative rounded-2xl p-4">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{stat.value}</span>
                    <span className="ml-1.5 font-serif text-lg italic text-gradient-brand">{stat.unit}</span>
                    <span className="mt-1 block text-xs leading-snug text-muted-foreground">{stat.label}</span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </motion.div>

        <motion.a
          href="#about"
          aria-label="Scroll to my story"
          className="group mt-12 inline-flex text-muted-foreground transition-colors hover:text-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
        >
          <span className="glass-chip flex h-10 w-10 items-center justify-center rounded-full">
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </span>
        </motion.a>
      </Container>

      <motion.div
        className="relative mt-16 -mx-4 mb-10 -rotate-2 sm:mt-20"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <Marquee items={marqueeItems} className="rounded-none border-x-0" />
      </motion.div>
    </section>
  );
}
