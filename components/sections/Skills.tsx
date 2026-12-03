import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';
import { ServiceCard } from '@/components/services/ServiceCard';
import { services } from '@/content/services';
import { skills } from '@/content/skills';
import { cn } from '@/lib/utils';

export function Skills() {
  return (
    <Section
      id="skills"
      title="What I can *build* for you"
      description="End-to-end delivery across the stack — from the data layer to the UI, with AI integration when the problem calls for it."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.08} y={40} className="h-full">
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </div>

      <div className="mt-24">
        <RevealText
          as="h3"
          text="The *toolbox*"
          className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.04em] text-foreground"
        />
        {/* Bento: alternate wide/narrow so the grid has rhythm, not a uniform wall. */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-6">
          {skills.map((group, index) => (
            <Reveal
              key={group.category}
              delay={(index % 3) * 0.08}
              className={cn(index % 4 === 0 || index % 4 === 3 ? 'md:col-span-4' : 'md:col-span-2')}
            >
              <Card className="h-full">
                <h4 className="font-serif text-2xl italic text-foreground">{group.category}</h4>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge key={item} variant="outline">
                      {item}
                    </Badge>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
