'use client';

import { ArrowLeftRight } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { choosePath, usePathContent } from '@/components/path/PathProvider';
import { PATHS, otherPath } from '@/content/paths';

/**
 * The blueprint coming to life, for the chosen path: five steps down one
 * dashed line, each with what the client has in hand at the end of it.
 * The drawing behind the page develops in step with them. At the end, the
 * other path is one press away: most businesses need both.
 */
export function Journey() {
  const content = usePathContent();
  const other = PATHS[otherPath(content.id)];

  return (
    <Section
      id="journey"
      key={content.id}
      title={content.journeyTitle}
      description="Five steps, and you see each one take shape. Keep scrolling: the Clueprint behind this page is drawn the same way."
    >
      <Reveal y={24}>
        <div className="glass mx-auto mb-14 max-w-3xl rounded-[1.75rem] p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-foreground sm:text-2xl">Why Clueprint</h3>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
            Most people know what they need from software but can’t yet picture it. That’s the clue. We take what you
            tell us about your business, your customers and the work that slows you down, and turn it into a Clueprint:
            a clear drawing of what we’ll build, how it fits together and what it will cost, made before anything is
            built. <span className="text-foreground">You agree to the drawing, and we build exactly that.</span>
          </p>
        </div>
      </Reveal>

      <ol className="relative mx-auto max-w-3xl">
        {/* The line the journey runs along. */}
        <span aria-hidden="true" className="absolute bottom-10 left-7 top-7 border-l border-dashed border-foreground/30" />
        {content.steps.map((step, i) => (
          <li key={step.title} className="relative pb-6 pl-20 last:pb-0 sm:pl-24">
            <Reveal y={30}>
              <span className="glass-chip absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full text-lg font-semibold tabular-nums text-foreground">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="glass glass-spot rounded-[1.75rem] p-6 sm:p-7">
                <h3 className="text-xl font-semibold text-foreground sm:text-2xl">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">{step.text}</p>
                <p className="mt-5 border-t border-border pt-4 text-sm text-foreground">
                  <span className="text-muted-foreground">You get: </span>
                  {step.get}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal y={20}>
        <div className="mx-auto mt-14 flex max-w-3xl flex-col items-start gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Need both? </span>
            Most businesses do: a site that takes the order, and an agent that handles what comes after.
          </p>
          <Button variant="outline" onClick={() => choosePath(other.id)}>
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            See the {other.phrase} Clueprint
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
