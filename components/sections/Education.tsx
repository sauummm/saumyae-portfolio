import { GraduationCap, Award } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/motion/Reveal';
import { education } from '@/content/education';
import { achievements } from '@/content/certifications';

export function Education() {
  return (
    <Section id="education" title="Education & *credentials*">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          {education.map((entry, index) => (
            <Reveal key={entry.institution} delay={index * 0.08}>
              <Card>
                <div className="flex items-start gap-4">
                  <span className="glass-chip flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"><GraduationCap className="h-5 w-5 text-accent" aria-hidden="true" /></span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">{entry.degree}</h3>
                    <p className="font-serif text-lg italic text-muted-foreground">{entry.institution}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {entry.startDate} – {entry.endDate}
                      {entry.gpa && ` · GPA ${entry.gpa}`}
                    </p>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {achievements.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <Card>
                <div className="flex items-start gap-4">
                  <span className="glass-chip flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"><Award className="h-5 w-5 text-accent-2" aria-hidden="true" /></span>
                  <div>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-foreground underline-offset-2 hover:underline"
                      >
                        {item.title}
                      </a>
                    ) : (
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                    )}
                    {item.issuer && <p className="text-sm text-muted-foreground">{item.issuer}</p>}
                    {item.description && (
                      <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                    )}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
