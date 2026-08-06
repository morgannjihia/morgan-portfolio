import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ExperienceSection from '../components/ExperienceSection';

export const metadata = {
  title: 'Experience & Education | Morgan Kahari - ICT Support & Networking',
  description: 'Formal ICT Level 6 education, IT Support attachment at MNTRH, practical lab work, and self-study.',
};

export default function ExperiencePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative overflow-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      <main className="flex-1 pt-24 pb-12">
        <ExperienceSection />
      </main>
      <Footer />
    </div>
  );
}
