'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { profileData } from '@/config/siteData';

interface CharRevealProps {
  text: string;
  className?: string;
  delayStart?: number;
}

function CharReveal({ text, className = '', delayStart = 0 }: CharRevealProps) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, i) => (
        <span
          key={i}
          className="char-reveal"
          style={{ transitionDelay: `${delayStart + i * 0.025}s` }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger reveal on mount
    const timer = setTimeout(() => {
      if (sectionRef.current) {
        sectionRef.current.classList.add('is-visible');
      }
    }, 100);

    // Parallax on scroll — reduced on mobile to avoid content disappearing too fast
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (scrolled > window.innerHeight) return;
      const isMobile = window.innerWidth < 768;
      const textFactor = isMobile ? 0.06 : 0.15;
      const visualFactor = isMobile ? -0.03 : -0.08;
      const fadeStart = isMobile ? window.innerHeight * 1.2 : window.innerHeight * 0.8;
      if (textRef.current) {
        textRef.current.style.transform = `translate3d(0, ${scrolled * textFactor}px, 0)`;
        textRef.current.style.opacity = String(Math.max(0, 1 - scrolled / fadeStart));
      }
      if (visualRef.current) {
        visualRef.current.style.transform = `translate3d(0, ${scrolled * visualFactor}px, 0)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);


  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-16 px-5 lg:px-12"
    >
      {/* Atmospheric background — smooth centred radial glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        {/* Large centred primary glow — the main light source */}
        <div
          className="absolute"
          style={{
            width: '900px',
            height: '900px',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -60%)',
            background: 'radial-gradient(circle, rgba(14,165,233,0.13) 0%, rgba(14,165,233,0.05) 40%, transparent 70%)',
            filter: 'blur(80px)',
            borderRadius: '50%',
            animation: 'float-gentle 10s ease-in-out infinite',
          }}
        />

        {/* Smaller tighter bright core */}
        <div
          className="absolute"
          style={{
            width: '400px',
            height: '400px',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -65%)',
            background: 'radial-gradient(circle, rgba(56,189,248,0.10) 0%, transparent 65%)',
            filter: 'blur(40px)',
            borderRadius: '50%',
            animation: 'float-gentle 7s ease-in-out infinite reverse',
          }}
        />

        {/* Bottom-right soft accent glow */}
        <div
          className="absolute"
          style={{
            width: '600px',
            height: '600px',
            bottom: '-100px',
            right: '-100px',
            background: 'radial-gradient(circle, rgba(14,165,233,0.07) 0%, transparent 65%)',
            filter: 'blur(60px)',
            borderRadius: '50%',
            animation: 'float-gentle 14s ease-in-out infinite',
          }}
        />

        {/* Dark vignette edges — makes centre feel brighter */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 50% 40%, transparent 30%, rgba(3,10,20,0.55) 100%)',
          }}
        />

        {/* Subtle dot grid fading from centre */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: 'radial-gradient(rgba(14,165,233,0.5) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage: 'radial-gradient(ellipse at 50% 40%, black 0%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 40%, black 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Scanning line on right edge */}
      <div className="absolute inset-y-0 right-12 w-px bg-white/5 hidden lg:block overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-80 bg-gradient-to-b from-transparent via-primary/20 to-transparent animate-sys-scan" />
      </div>

      <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

        {/* Left: Typography block */}
        <div ref={textRef} className="lg:col-span-7 flex flex-col gap-6">
          {/* Status badge */}
          <div className="flex items-center gap-3 reveal-blur">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-xs font-mono text-primary uppercase tracking-widest">
              Available for hire
            </span>
          </div>

          {/* Massive headline with light-scan */}
          <h1
            className="text-foreground leading-[0.85] tracking-tighter font-sans font-extrabold select-none"
            style={{ fontSize: 'clamp(2.6rem, 10vw, 8rem)' }}
          >
            <span className="block">
              <CharReveal text={profileData.firstName} delayStart={0.1} />
            </span>
            <span className="block pl-8 lg:pl-20">
              <CharReveal text={profileData.lastName} delayStart={0.3} />
            </span>
          </h1>

          {/* Role label */}
          <div className="reveal-blur flex items-center gap-4">
            <div className="h-px w-12 bg-primary/50" />
            <span className="font-mono text-sm text-muted-foreground uppercase tracking-widest">
              {profileData.role}
            </span>
          </div>

          {/* Description */}
          <p className="reveal-blur max-w-lg text-base text-muted-foreground font-light leading-relaxed">
            {profileData.bio}
          </p>

          {/* CTA buttons */}
          <div className="reveal-blur flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="group flex items-center gap-2 px-5 py-3 rounded-lg bg-foreground text-background text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-lg flex-1 sm:flex-none justify-center sm:justify-start"
            >
              View My Work
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            <a
              href="/contact"
              className="px-5 py-3 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-white/5 hover:border-primary/40 transition-all duration-300 flex-1 sm:flex-none text-center"
            >
              Hire Me
            </a>

            {/* Download CV button */}
            {/* NOTE: Wire this to the actual CV file once supplied */}
            <a
              href={profileData.cvPath}
              download
              className="group flex items-center gap-2 px-5 py-3 rounded-lg glass-panel-strong text-primary text-sm font-medium hover:bg-primary/10 transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17v3a1 1 0 001 1h16a1 1 0 001-1v-3" />
              </svg>
              Download CV
            </a>
          </div>
        </div>

        {/* Right: Profile photo panel — hidden on very small screens, shows above text on mobile via order */}
        <div
          ref={visualRef}
          className="lg:col-span-5 flex items-center justify-center relative pointer-events-none select-none order-first lg:order-last"
        >
          <div className="relative w-44 h-44 sm:w-64 sm:h-64 lg:w-96 lg:h-96 reveal-blur">
            {/* Glow ring behind photo */}
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl scale-110" />
            <div className="absolute inset-2 rounded-full border border-primary/20" />

            {/* Profile photo — FIXED: src correctly points to Me.jpeg */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-primary/30 shadow-2xl">
              <Image
                src={profileData.profileImage}
                alt={`${profileData.firstName} ${profileData.lastName} — ICT Support and Networking professional`}
                fill
                sizes="(max-width: 768px) 288px, 384px"
                className="object-cover object-top"
                priority
              />
            </div>

            {/* Floating badge: availability */}
            <div className="absolute -bottom-4 -right-4 glass-panel-strong rounded-xl px-4 py-3 flex items-center gap-2.5 animate-float shadow-xl">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-mono text-foreground font-medium whitespace-nowrap">{profileData.statusBadge}</span>
            </div>

            {/* Floating badge: ICT Level */}
            <div className="absolute -top-4 -left-4 glass-panel rounded-xl px-3 py-2 text-xs font-mono text-muted-foreground shadow-lg">
              {profileData.levelBadge}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground reveal-blur">
        <span className="text-xs font-mono uppercase tracking-widest opacity-50">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent" />
      </div>
    </section>
  );
}