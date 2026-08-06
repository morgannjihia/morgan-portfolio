import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SkillsSection from '../components/SkillsSection';

export const metadata = {
  title: 'Technical Skills | Morgan Kahari - ICT Support & Networking',
  description: 'Explore technical competencies in networking, hardware troubleshooting, OS deployment, and web development.',
};

export default function SkillsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative overflow-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      <main className="flex-1 pt-24 pb-12">
        <SkillsSection />
      </main>
      <Footer />
    </div>
  );
}
