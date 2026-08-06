import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6 text-foreground relative overflow-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      
      <div className="text-center max-w-md z-10">
        <div className="flex justify-center mb-4">
          <h1 className="text-9xl font-extrabold text-primary/20 tracking-tighter">404</h1>
        </div>

        <h2 className="text-3xl font-bold tracking-tight mb-3 text-foreground">Page Not Found</h2>
        <p className="text-sm font-mono text-muted-foreground mb-8 leading-relaxed">
          The requested section or route does not exist. Let's get you back on track!
        </p>

        <div className="flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold text-xs tracking-tight hover:bg-accent transition-colors duration-200 shadow-lg"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}