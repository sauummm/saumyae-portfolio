import { SocialIcon } from '@/components/ui/icons';
import { Container } from '@/components/ui/Container';
import { site } from '@/content/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden pt-10">
      <Container>
        <div className="glass mt-6 flex flex-col gap-6 rounded-[2rem] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="text-sm font-semibold text-foreground">{site.name}</p>
            <p className="mt-1 font-serif text-base italic text-muted-foreground">{site.role}</p>
          </div>

          <div className="flex items-center gap-2">
            {site.social.map((link) => {
              const external = link.href.startsWith('http');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={link.label}
                  className="glass-chip flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-[color,transform] duration-300 hover:-translate-y-1 hover:text-foreground"
                >
                  <SocialIcon icon={link.icon} className="h-[18px] w-[18px]" />
                </a>
              );
            })}
          </div>

          <p className="text-xs text-muted-foreground">
            © {year} {site.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
        </div>
      </Container>

      {/* The signature — the name again, enormous and hollow, bleeding off
          the bottom edge. Decorative; the name is already in the row above. */}
      <p
        aria-hidden="true"
        className="text-outline pointer-events-none mt-10 -mb-[0.22em] select-none whitespace-nowrap text-center text-[13.5vw] font-black leading-none tracking-[-0.06em]"
      >
        {site.name.split(' ')[0]}
        <span className="font-serif font-normal italic tracking-[-0.02em]">{site.name.split(' ').slice(1).join(' ')}</span>
      </p>
    </footer>
  );
}
