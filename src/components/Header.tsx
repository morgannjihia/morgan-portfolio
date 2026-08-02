'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { contactData } from '@/config/siteData';

const navLinks = [
  { label: 'Skills', href: '/skills', hash: '#skills' },
  { label: 'Projects', href: '/projects', hash: '#projects' },
  { label: 'Experience', href: '/experience', hash: '#experience' },
  { label: 'Recommendations', href: '/recommendations', hash: '#testimonials' },
  { label: 'Contact', href: '/contact', hash: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 px-6 py-5 flex justify-between items-center transition-all duration-500 pointer-events-none ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        {/* Left: Logo */}
        <div className="pointer-events-auto">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9 rounded-full overflow-hidden glass-panel flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <Image src="/assets/images/app-logo.jpeg" alt="Logo" fill className="object-cover" />
            </div>
            <span className="font-sans text-sm font-semibold text-foreground tracking-tight hidden sm:block">
              Morgan Kahari
            </span>
          </Link>
        </div>

        {/* Center: Nav links */}
        <div
          className={`hidden md:flex pointer-events-auto absolute left-1/2 -translate-x-1/2 items-center p-1 rounded-full glass-panel transition-all duration-300 ${
            scrolled ? 'shadow-lg' : ''
          }`}
        >
          {navLinks?.map((link) => {
            const targetHref = pathname === '/' ? link.hash : link.href;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.label}
                href={targetHref}
                className={`group/link relative text-xs font-medium rounded-full px-5 py-2 transition-colors duration-200 ${
                  isActive ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.label}
                <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-0 group-hover/link:opacity-100'
                }`} />
              </Link>
            );
          })}
        </div>

        {/* Right: Social + CTA */}
        <div className="pointer-events-auto flex items-center gap-3">
          {/* LinkedIn */}
          <a
            href={contactData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="hidden md:flex items-center justify-center w-9 h-9 rounded-full glass-panel text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>

          {/* GitHub */}
          <a
            href={contactData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="hidden md:flex items-center justify-center w-9 h-9 rounded-full glass-panel text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>

          {/* Hire Me CTA */}
          <Link
            href={pathname === '/' ? '#contact' : '/contact'}
            className="pointer-events-auto flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-semibold tracking-tight hover:bg-accent transition-colors duration-300 shadow-lg"
          >
            Hire Me
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="md:hidden pointer-events-auto w-10 h-10 rounded-full glass-panel flex items-center justify-center text-foreground"
          >
            <div className="flex flex-col gap-[5px] items-end w-4">
              <span
                className={`w-full h-[1.5px] bg-current rounded-full transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-[6.5px]' : ''
                }`}
              />
              <span
                className={`h-[1.5px] bg-current rounded-full transition-all duration-300 ${
                  menuOpen ? 'w-0 opacity-0' : 'w-3/4'
                }`}
              />
              <span
                className={`h-[1.5px] bg-current rounded-full transition-all duration-300 ${
                  menuOpen ? 'w-full -rotate-45 -translate-y-[6.5px]' : 'w-1/2'
                }`}
              />
            </div>
          </button>
        </div>
      </nav>
      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden px-6 text-center"
          onClick={handleNavClick}
        >
          {navLinks?.map((link) => {
            const targetHref = pathname === '/' ? link.hash : link.href;

            return (
              <Link
                key={link.label}
                href={targetHref}
                onClick={handleNavClick}
                className="text-2xl font-semibold text-foreground hover:text-primary transition-colors duration-200"
              >
                {link.label}
              </Link>
            );
          })}
          <div className="flex items-center gap-6 mt-4">
            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href={contactData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
          </div>
          <Link
            href={pathname === '/' ? '#contact' : '/contact'}
            onClick={handleNavClick}
            className="mt-2 px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm"
          >
            Hire Me
          </Link>
        </div>
      )}
    </>
  );
}