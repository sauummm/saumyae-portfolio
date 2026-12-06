import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/motion/Reveal';

const STEPS = [
  {
    title: 'You tell us',
    text: "What you do, who it's for, and what's in the way. A call or a message is enough to start.",
    get: 'A clear brief, in your words',
  },
  {
    title: 'We draw your blueprint',
    text: 'The screens, the data, the services, and where AI earns its place: drawn and agreed before any code is written.',
    get: 'The plan: what gets built, and how',
  },
  {
    title: 'We build it',
    text: 'Layer by layer, from the frontend to the database to the agents, with a working build to try along the way.',
    get: 'Software you can use while it grows',
  },
  {
    title: 'We deliver',
    text: 'Tested, deployed, and handed over with what you need to run it.',
    get: 'Your solution, live',
  },
];

/**
 * How it works: the four steps from a conversation to a delivered product,
 * on a line like the stages of a drawing. The blueprint behind the page is
 * being drawn the same way as the visitor scrolls.
 */
export function Journey() {
  return (
    <Section
      id="journey"
      title="From your idea to *your blueprint*"
      description="Four steps, and you see each one take shape. Keep scrolling: the blueprint behind this page is drawn the same way."
    >
      <ol className="relative grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* The line the steps sit on. */}
        <span
          aria-hidden="true"
          className="absolute left-7 right-7 top-7 hidden border-t border-dashed border-foreground/30 lg:block"
        />
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative">
            <Reveal y={30} delay={i * 0.08} className="flex h-full flex-col">
              <span className="glass-chip relative z-10 flex h-14 w-14 items-center justify-center rounded-full text-lg font-semibold tabular-nums text-foreground">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="glass glass-spot mt-5 flex flex-1 flex-col rounded-[1.75rem] p-6">
                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground text-pretty">{step.text}</p>
                <p className="mt-6 border-t border-border pt-4 text-sm text-foreground">
                  <span className="text-muted-foreground">You get: </span>
                  {step.get}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
