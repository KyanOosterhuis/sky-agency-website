import Navigation from '@/components/shared/Navigation';
import WebHero from '@/components/web/Hero';
import Offerings from '@/components/web/Offerings';
import WhyUs from '@/components/web/WhyUs';
import Process from '@/components/web/Process';
import Testimonials from '@/components/content/Testimonials';
import WebPortfolio from '@/components/web/WebPortfolio';
import TechStack from '@/components/web/TechStack';
import WebCTA from '@/components/web/WebCTA';
import Footer from '@/components/shared/Footer';

export const metadata = {
  title: 'Sky Agency Web Development - Gratis Website Preview | Custom Websites Marbella',
  description: 'Gratis website preview voor jouw bedrijf. Custom high-end websites gebouwd met Next.js, SEO geoptimaliseerd en AI-powered. Vanuit Marbella, España.',
};

export default function WebDivisionPage() {
  return (
    <main>
      <Navigation />
      <WebHero />
      <Offerings />
      <WhyUs />
      <Process />
      <Testimonials />
      <WebPortfolio />
      <TechStack />
      <WebCTA />
      <Footer />
    </main>
  );
}
