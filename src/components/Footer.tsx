import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs font-mono text-muted-foreground">
          © {new Date().getFullYear()} Morgan Kahari. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-muted-foreground">
          <Link href="/skills" className="hover:text-primary transition-colors">Skills</Link>
          <Link href="/projects" className="hover:text-primary transition-colors">Projects</Link>
          <Link href="/experience" className="hover:text-primary transition-colors">Experience</Link>
          <Link href="/recommendations" className="hover:text-primary transition-colors">Recommendations</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </div>

        <p className="text-xs font-mono text-muted-foreground opacity-50">
          ICT Support &amp; Networking · Nairobi, Kenya
        </p>
      </div>
    </footer>
  );
}
