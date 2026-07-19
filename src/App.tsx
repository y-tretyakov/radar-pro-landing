import { Header } from '@/components/layout/Header/Header';
import { Footer } from '@/components/layout/Footer/Footer';
import { Hero } from '@/components/sections/Hero/Hero';
import { Metrics } from '@/components/sections/Metrics/Metrics';
import { Problem } from '@/components/sections/Problem/Problem';
import { Solution } from '@/components/sections/Solution/Solution';
import { HowItWorks } from '@/components/sections/HowItWorks/HowItWorks';
import { Signals } from '@/components/sections/Signals/Signals';
import { Scoring } from '@/components/sections/Scoring/Scoring';
import { Architecture } from '@/components/sections/Architecture/Architecture';
import { RoadmapSection } from '@/components/sections/Roadmap/Roadmap';
import { Philosophy } from '@/components/sections/Philosophy/Philosophy';
import { Testimonials } from '@/components/sections/Testimonials/Testimonials';
import { Investor } from '@/components/sections/Investor/Investor';
import { Sponsor } from '@/components/sections/Sponsor/Sponsor';
import { FAQ } from '@/components/sections/FAQ/FAQ';
import { CTA } from '@/components/sections/CTA/CTA';
import { ScrollProgress } from '@/components/effects/ScrollProgress/ScrollProgress';

export function App() {
  return (
    <>
      <ScrollProgress />
      <Header />

      <main>
        <Hero />
        <Metrics />
        <Problem />
        <Solution />
        <HowItWorks />
        <Signals />
        <Scoring />
        <Architecture />
        <RoadmapSection />
        <Testimonials />
        <Philosophy />
        <Investor />
        <Sponsor />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  );
}
