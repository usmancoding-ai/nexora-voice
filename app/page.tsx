'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SoftwareShowcase from '@/components/SoftwareShowcase';
import Features from '@/components/Features';
import NumberGeneratorSection from '@/components/NumberGeneratorSection';
import BuyForm from '@/components/BuyForm';
import DialerComingSoon from '@/components/DialerComingSoon';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <SoftwareShowcase />
        <Features />
        <NumberGeneratorSection />
        <BuyForm />
        <DialerComingSoon />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
