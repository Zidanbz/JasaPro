import Header from '@/components/layout/header';
import Hero from '@/components/sections/hero';
import Stats from '@/components/sections/stats';
import Services from '@/components/sections/services';
import Testimonials from '@/components/sections/testimonials';
import CTA from '@/components/sections/cta';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Stats />
        <Services />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
