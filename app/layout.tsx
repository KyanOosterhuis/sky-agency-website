import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sky Agency - De Creatieve Groeipartner | Aandacht naar Actie',
  description: 'Sky Agency: Resultaatgerichte marketing met content creation, social media, ad campaigns, cinematic video en custom websites. Gevestigd in Marbella, España.',
  keywords: 'marketing bureau, content creation, social media, ad campaigns, custom websites, SEO, Marbella',
  openGraph: {
    title: 'Sky Agency - De Creatieve Groeipartner',
    description: 'Aandacht naar Actie - Resultaatgerichte Marketing',
    url: 'https://hello.wearesky.agency',
    siteName: 'Sky Agency',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Syne:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-sky-dark text-white antialiased overflow-x-hidden">
        <div className="noise" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
