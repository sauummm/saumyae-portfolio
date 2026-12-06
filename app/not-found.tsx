import { Home } from 'lucide-react';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export default function NotFound() {
  return (
    <Container className="flex min-h-[80vh] pt-24 flex-col items-center justify-center gap-4 text-center">
      <p className="text-[clamp(6rem,22vw,14rem)] font-black leading-none tracking-[-0.06em] text-foreground text-3d">404</p>
      <h1 className="font-serif text-4xl italic text-foreground sm:text-5xl">Lost in the glass.</h1>
      <p className="max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <LinkButton href="/" className="mt-4">
        <Home className="h-4 w-4" aria-hidden="true" />
        Back home
      </LinkButton>
    </Container>
  );
}
