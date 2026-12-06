import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Providers } from './providers';
import { SkipLink } from '@/components/ui/SkipLink';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BlueprintBackdrop } from '@/components/fx/BlueprintBackdrop';
import { JourneyRail } from '@/components/fx/JourneyRail';
import { PointerTracker } from '@/components/fx/PointerTracker';
import { ScrollProgress } from '@/components/fx/ScrollProgress';
import { site } from '@/content/site';
import { PathSheet } from '@/components/path/PathProvider';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// The editorial counterpoint to Geist: used for the italic accent words in
// headlines and the second line of the hero name.
const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
});

const title = `${site.name} — ${site.role}`;

// The site is light by default whatever the time or the browser's setting;
// "only light" also keeps browsers from darkening it on their own.
export const viewport: Viewport = {
  colorScheme: 'only light',
  themeColor: '#f3f7fd',
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description: site.tagline,
  keywords: [
    'The Blueprint',
    'software studio',
    'AI workflows',
    'AI agents',
    'website design',
    'app development',
    'full-stack development',
    'React',
    'Next.js',
    'ASP.NET Core',
    'Angular',
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: 'website',
    url: site.url,
    siteName: site.name,
    title,
    description: site.tagline,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: site.tagline,
  },
};

// suppressHydrationWarning on <html> pairs with next-themes: its blocking
// inline script sets the "dark" class before hydration, which would
// otherwise always be flagged as a mismatch. See app/providers.tsx.
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {/* Every visit opens in light: a dark choice from an earlier visit is
            forgotten before next-themes reads it. A link to the AI workflows
            blueprint (?for=ai) opens on its cobalt sheet from the first paint.
            In Chromium, glass panes also bend what is behind them, through
            the #lg-lens filter below. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{localStorage.removeItem('theme')}catch(e){}var d=document.documentElement;if(navigator.userAgentData)d.classList.add('lg-refract');if(/[?&]for=ai(&|$)/.test(location.search))d.classList.add('sheet-cobalt')",
          }}
        />
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id="lg-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="2" seed="7" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="3" result="soft" />
            <feDisplacementMap in="SourceGraphic" in2="soft" scale="34" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        {/* With scripts off no side can be chosen, so the page is never held on the first screen. */}
        <noscript>
          <style>{'body{overflow:auto!important}'}</style>
        </noscript>
        <Providers>
          <PathSheet />
          <BlueprintBackdrop />
          <JourneyRail />
          <PointerTracker />
          <ScrollProgress />
          <SkipLink />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
