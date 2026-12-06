import { Section } from '@/components/ui/Section';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { Reveal } from '@/components/motion/Reveal';
import { projects } from '@/content/projects';
import { cn } from '@/lib/utils';

// Featured first. Array.prototype.sort is stable (ES2019+), so within each group
// the authored order from content/projects.ts is preserved untouched.
const orderedProjects = [...projects].sort(
  (a, b) => Number(b.featured) - Number(a.featured),
);

// Bento rhythm on a 3-col grid: wide/narrow, then narrow/wide, repeating.
const isWide = (index: number) => index % 4 === 0 || index % 4 === 3;

export function Projects() {
  return (
    <Section
      id="projects"
      title="Blueprints we’ve *built*"
      description="Enterprise, full-stack and applied-AI work. Some of it public, some kept general where the work is the client's to show."
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {orderedProjects.map((project, index) => (
          <Reveal
            key={project.slug}
            delay={(index % 2) * 0.12}
            y={50}
            className={cn('h-full', isWide(index) && 'lg:col-span-2')}
          >
            <ProjectCard project={project} wide={isWide(index)} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
