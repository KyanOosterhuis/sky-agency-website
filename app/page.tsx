import Navigation from '@/components/shared/Navigation';
import ContentHero from '@/components/content/Hero';
import TrustedBrands from '@/components/content/TrustedBrands';
import Services from '@/components/content/Services';
import Testimonials from '@/components/content/Testimonials';
import Portfolio from '@/components/content/Portfolio';
import WhyChooseUs from '@/components/content/WhyChooseUs';
import ContentCTA from '@/components/content/CTASection';
import Footer from '@/components/shared/Footer';

export default function ContentDivisionPage() {
  return (
    <main>
      <Navigation />
      <ContentHero />
      <TrustedBrands />
      <Services />
      <Portfolio />
      <WhyChooseUs />
      <Testimonials />
      <ContentCTA />
      <Footer />
    </main>
  );
}
