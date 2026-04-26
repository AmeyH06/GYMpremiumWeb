'use client';

import dynamic from 'next/dynamic';

// Dynamic imports to reduce initial bundle size
const SmoothScrollProvider = dynamic(() => import('@/components/SmoothScrollProvider'), { ssr: false });
const ThemeProvider = dynamic(() => import('@/components/ThemeProvider'), { ssr: false });
const Navigation = dynamic(() => import('@/components/Navigation'), { ssr: false });
const WhatsAppFloat = dynamic(() => import('@/components/WhatsAppFloat'), { ssr: false });
const StickyMobileCTA = dynamic(() => import('@/components/StickyMobileCTA'), { ssr: false });
const BackToTop = dynamic(() => import('@/components/BackToTop'), { ssr: false });

// Sections
const HeroScroll = dynamic(() => import('@/sections/HeroScroll'), { ssr: false });
const About = dynamic(() => import('@/sections/About'), { ssr: false });
const MorphSequence = dynamic(() => import('@/sections/MorphSequence'), { ssr: false });
const RotatingShowcase = dynamic(() => import('@/sections/RotatingShowcase'), { ssr: false });
const Programs = dynamic(() => import('@/sections/Programs'), { ssr: false });
const Membership = dynamic(() => import('@/sections/Membership'), { ssr: false });
const Stats = dynamic(() => import('@/sections/Stats'), { ssr: false });
const Transformations = dynamic(() => import('@/sections/Transformations'), { ssr: false });
const Testimonials = dynamic(() => import('@/sections/Testimonials'), { ssr: false });
const Trainers = dynamic(() => import('@/sections/Trainers'), { ssr: false });
const Gallery = dynamic(() => import('@/sections/Gallery'), { ssr: false });
const Schedule = dynamic(() => import('@/sections/Schedule'), { ssr: false });
const FAQ = dynamic(() => import('@/sections/FAQ'), { ssr: false });
const Contact = dynamic(() => import('@/sections/Contact'), { ssr: false });
const Footer = dynamic(() => import('@/sections/Footer'), { ssr: false });

export default function Home() {
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <Navigation />
        
        <main>
          <HeroScroll />
          <About />
          <MorphSequence />
          <RotatingShowcase />
          <Programs />
          <Membership />
          <Stats />
          <Transformations />
          <Testimonials />
          <Trainers />
          <Gallery />
          <Schedule />
          <FAQ />
          <Contact />
        </main>

        <Footer />
        <WhatsAppFloat />
        <StickyMobileCTA />
        <BackToTop />
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
