import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactSection from '../components/ContactSection';

export const metadata = {
  title: 'Get In Touch | Morgan Kahari - ICT Support & Networking',
  description: 'Reach out for ICT support roles, networking positions, and internship opportunities.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative overflow-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      <main className="flex-1 pt-24 pb-12">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
