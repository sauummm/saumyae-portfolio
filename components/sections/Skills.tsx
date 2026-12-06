import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';
import { ServiceIndex } from '@/components/services/ServiceIndex';
import { HairlineStack } from '@/components/fx/HairlineStack';
import { services } from '@/content/services';
import { skills } from '@/content/skills';

export function Skills() {
  return (
    <Section
      id="skills"
      title="What I can *build* for you"
      description="End-to-end delivery across the stack — from the data layer to the UI, with AI integration when the problem calls for it."
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal y={40} className="lg:col-span-7">
          <ServiceIndex services={services} />
        </Reveal>
        <Reveal y={40} delay={0.1} className="lg:col-span-5">
          <div className="glass mx-auto w-full max-w-md rounded-[2rem] p-6 lg:sticky lg:top-28">
            <HairlineStack />
          </div>
        </Reveal>
      </div>

      <div className="mt-28">
        <RevealText
          as="h3"
          text="The toolbox"
          className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-foreground"
        />
        {/* Set as a list, not a wall of cards: the category on the left, what's in it on the right. */}
        <dl className="glass mt-10 grid grid-cols-1 gap-x-10 gap-y-8 rounded-[2rem] p-7 sm:p-10 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
          {skills.map((group) => (
            <div key={group.category} className="contents">
              <dt className="text-lg font-semibold text-foreground">{group.category}</dt>
              <dd className="-mt-6 text-lg leading-relaxed text-muted-foreground text-pretty md:mt-0">
                {group.items.join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
