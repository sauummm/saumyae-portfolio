'use client';

import { ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { HeroFace } from '@/components/hero/HeroFace';
import { RoleCycler } from '@/components/hero/RoleCycler';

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

/**
 * Full-bleed first screen, not a `Section`: it's the page's top, not an
 * anchored nav destination, so it skips Section's id/scroll-mt/header shape.
 */
export function Hero() {
  return (
    <section id="brief" className="relative overflow-hidden pb-16">
      {/* The first screen: the same face the black glass shows, in the other colours. */}
      <div className="relative h-dvh min-h-[36rem]">
        <HeroFace mode="hero" />
      </div>

      <Container className="relative max-w-7xl">
        {/* Below the first screen: what we build, then the record, set as type. */}
        <motion.div
          className="glass mt-16 grid grid-cols-1 gap-12 rounded-[2rem] p-7 sm:p-10 lg:grid-cols-12 lg:gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="lg:col-span-4">
            <p className="text-lg text-muted-foreground" aria-hidden="true">
              We build
            </p>
            <p className="mt-1 font-serif text-[clamp(1.9rem,3vw,2.75rem)] italic leading-tight [perspective:600px]">
              <RoleCycler phrases={phrases} />
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4 lg:col-span-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end gap-2">
                <dt className="text-sm leading-snug text-muted-foreground">{stat.label}</dt>
                <dd className="whitespace-nowrap text-[clamp(1.75rem,2.6vw,2.4rem)] font-semibold leading-none text-foreground">
                  {stat.value}
                  <span className="ml-1.5 text-base font-medium text-accent">{stat.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.a
          href="#journey"
          aria-label="Scroll to how it works"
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

    </section>
  );
}
