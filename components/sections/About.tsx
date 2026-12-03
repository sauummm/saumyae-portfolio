import { MapPin } from 'lucide-react';
import { SectionHeader } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { PlaceholderImage } from '@/components/ui/PlaceholderImage';
import { Reveal } from '@/components/motion/Reveal';
import { JourneyTimeline } from '@/components/about/JourneyTimeline';
import { site } from '@/content/site';
import { journey } from '@/content/journey';
import type { Asset } from '@/types';

// Not sourced from content/site.ts — this is the one photo on the site,
// scoped separately from the "no photos" rule that governs project cards
// and case studies (see content/projects.ts) since a personal headshot in
// an About section isn't a project screenshot.
const headshot: Asset = {
  src: '/images/saumyae-headshot.png',
  alt: `Photo of ${site.name}`,
  status: 'ready',
};

export function About() {
  return (
    // Header is rendered inside the grid (not via Section's own props) so
    // the photo column starts flush with the headline.
    <section id="about" className="relative scroll-mt-28 py-20 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <div>
            <SectionHeader title="Why I build *end to end*" className="mb-10" />

            <Reveal>
              <p className="text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-[1.9rem]">
                I never wanted to own just one layer of a product. In college I kept gravitating
                toward the pieces that connected everything —{' '}
                <span className="font-serif italic text-gradient-brand">the API, the data model, the UI on top</span>{' '}
                — so when it was time to specialize, I didn&apos;t.
              </p>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-6 text-muted-foreground sm:grid-cols-2">
              <Reveal delay={0.1}>
                <p className="leading-relaxed">
                  Today I&apos;m a full-stack engineer building enterprise systems: ASP.NET Core
                  APIs, Angular frontends, SQL Server underneath, shipped on Azure.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="leading-relaxed">
                  Outside day-to-day enterprise work, I follow the problems that stretch me — a
                  computer-vision safety system for railway platforms, an offline RAG chatbot built
                  solo for a hackathon judged by a clinical-data nonprofit. Same habit every time:
                  understand the whole pipeline before trusting any one layer of it.
                </p>
              </Reveal>
            </div>
          </div>

          {/* The headshot sits in a tilted glass frame that straightens on
              hover. aspect-[637/880] matches the source photo's own crop, so
              object-cover does zero extra cropping. `.headshot-fade` feathers
              the photo's flat studio backdrop into the glass. */}
          <Reveal x={30} y={0} delay={0.2} className="relative mx-auto w-full max-w-[320px] lg:mt-24">
            <div className="glass group rotate-[2.5deg] rounded-[2.25rem] p-3 transition-transform duration-700 hover:rotate-0">
              <div className="relative overflow-hidden rounded-[1.75rem] bg-linear-to-b from-accent/25 via-accent-2/15 to-accent-3/20">
                <PlaceholderImage
                  asset={headshot}
                  className="headshot-fade aspect-[637/880] w-full bg-transparent transition-transform duration-700 group-hover:scale-[1.04]"
                  sizes="(min-width: 1024px) 320px, 90vw"
                />
              </div>
              <p className="glass-chip absolute -bottom-4 -left-4 flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-foreground">
                <MapPin className="h-3.5 w-3.5 text-accent-2" aria-hidden="true" />
                Based in {site.location}
              </p>
            </div>
          </Reveal>
        </div>

        {/* The journey — a compact, real chronology (dates mirror
            content/education.ts / content/experience.ts exactly) rendered as
            a connected strip, distinct from the Track Record timeline. */}
        <div className="glass mt-20 rounded-[2rem] p-7 sm:p-10">
          <JourneyTimeline journey={journey} />
        </div>
      </Container>
    </section>
  );
}
