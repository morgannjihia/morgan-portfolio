import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TestimonialsSection from '../components/TestimonialsSection';

export const metadata = {
  title: 'Recommendations & Endorsements | Morgan Kahari',
  description: 'Feedback and endorsements from instructors, lab coordinators, and peers.',
};

export default function RecommendationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative overflow-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      <main className="flex-1 pt-24 pb-12">
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
