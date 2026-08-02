import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';

export const metadata: Metadata = {
  title: 'MorganPortfolio — ICT Support & Networking',
  description: 'Morgan Kahari is an ICT Support and Networking student with hands-on experience in hardware troubleshooting, LAN setup, and IT support. Based in Kenya.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Morgan Kahari — ICT Portfolio',
    description: 'ICT Support & Networking professional based in Kenya.',
    url: '/',
    siteName: 'MorganPortfolio',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      {/* Noise texture overlay for premium film-like feel */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Progressive blur at top */}
      <div className="gradient-blur" aria-hidden="true">
        <div /><div /><div /><div /><div /><div />
      </div>

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Morgan Kahari',
            jobTitle: 'ICT Support & Networking Student',
            description: 'ICT Level 6 student with hands-on experience in hardware troubleshooting, LAN configuration, and IT support.',
            url: 'https://morgan-portfolio.netlify.app',
            sameAs: [
              /* TODO: Add real LinkedIn and GitHub URLs */
            ],
            address: {
              '@type': 'PostalAddress',
              addressCountry: 'KE',
            },
          }),
        }}
      />

      <Header />

      <main>
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}