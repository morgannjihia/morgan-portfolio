import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectsSection from '../components/ProjectsSection';

export const metadata = {
  title: 'Selected Projects | Morgan Kahari - ICT Support & Networking',
  description: 'Practical lab work, computer maintenance, LAN configuration, OS installations, and web dev projects.',
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative overflow-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      <main className="flex-1 pt-24 pb-12">
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}
