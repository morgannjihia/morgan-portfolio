'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { testimonialsHeader, testimonials } from '@/config/siteData';

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(3);
  const isCarousel = testimonials.length > 3;

  // Touch & Drag state
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  // Detect responsive screen width to calculate exact visible cards
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1024) {
        setCardsPerView(3);
      } else if (window.innerWidth >= 768) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  // Calculate maximum index to prevent blank end pages
  const maxIndex = Math.max(0, testimonials.length - cardsPerView);

  // Ensure currentIndex never exceeds maxIndex when resizing window
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [cardsPerView, maxIndex, currentIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Auto-play timer for carousel (pauses on hover)
  useEffect(() => {
    if (!isCarousel || isHovered) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [isCarousel, isHovered, handleNext]);

  // Scroll reveal animation
  useEffect(() => {
    if (sectionRef.current) sectionRef.current.classList.add('is-visible');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Swipe gesture handlers
  const onTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    setTouchEnd(null);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setTouchStart(clientX);
  };

  const onTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setTouchEnd(clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  // Helper to extract initials from author name for fallback avatar
  const getInitials = (name: string) => {
    if (!name) return 'M';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.substring(0, 2).toUpperCase();
  };

  const totalPages = maxIndex + 1;

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-24 px-6 lg:px-12 border-t border-border overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4 block reveal-blur">
              {testimonialsHeader.sectionTag}
            </span>
            <h2 className="text-4xl lg:text-6xl font-extrabold text-foreground tracking-tight">
              <span className="block char-reveal" style={{ transitionDelay: '0s' }}>
                {testimonialsHeader.titleLine1}
              </span>
              <span
                className="block text-muted-foreground/40 char-reveal"
                style={{ transitionDelay: '0.1s' }}
              >
                {testimonialsHeader.titleLine2}
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <p className="reveal-blur text-sm font-mono text-muted-foreground max-w-sm md:text-right">
              {testimonialsHeader.description}
            </p>

            {/* Navigation Bar (Top-Right) for Carousel Mode */}
            {isCarousel && (
              <div className="flex items-center gap-4 mt-2 bg-secondary/40 backdrop-blur-md p-1.5 rounded-full border border-border">
                <button
                  onClick={handlePrev}
                  className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-200 active:scale-95"
                  aria-label="Previous testimonial"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <div className="flex items-center gap-1 font-mono text-xs text-muted-foreground px-2">
                  <span className="text-primary font-semibold">{String(currentIndex + 1).padStart(2, '0')}</span>
                  <span className="opacity-40">/</span>
                  <span className="opacity-60">{String(totalPages).padStart(2, '0')}</span>
                </div>

                <button
                  onClick={handleNext}
                  className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-200 active:scale-95"
                  aria-label="Next testimonial"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Content Area */}
        {!isCarousel ? (
          /* Grid View (1 to 3 items) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <TestimonialCard key={item.id} item={item} getInitials={getInitials} />
            ))}
          </div>
        ) : (
          /* Seamless Carousel View (Zero Blank Pages) */
          <div
            className="relative group/carousel"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onMouseDown={onTouchStart}
            onMouseMove={onTouchMove}
            onMouseUp={onTouchEnd}
          >
            {/* Left Side Floating Arrow (Desktop Hover) */}
            <button
              onClick={handlePrev}
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full glass-panel-strong border border-primary/30 flex items-center justify-center text-foreground hover:text-primary hover:scale-110 shadow-2xl transition-all duration-300 opacity-0 group-hover/carousel:opacity-100 hidden lg:flex"
              aria-label="Previous testimonial"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Right Side Floating Arrow (Desktop Hover) */}
            <button
              onClick={handleNext}
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full glass-panel-strong border border-primary/30 flex items-center justify-center text-foreground hover:text-primary hover:scale-110 shadow-2xl transition-all duration-300 opacity-0 group-hover/carousel:opacity-100 hidden lg:flex"
              aria-label="Next testimonial"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Carousel Slider Track (Precise card alignment, zero empty space) */}
            <div className="overflow-hidden py-2 -mx-3">
              <div
                className="flex transition-transform duration-500 ease-out cursor-grab active:cursor-grabbing select-none"
                style={{ transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)` }}
              >
                {testimonials.map((item) => (
                  <div
                    key={item.id}
                    className="shrink-0 px-3"
                    style={{ width: `${100 / cardsPerView}%` }}
                  >
                    <TestimonialCard item={item} getInitials={getInitials} />
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Progress Bar & Dot Indicators */}
            <div className="flex flex-col items-center gap-3 mt-10">
              <div className="flex items-center justify-center gap-2">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentIndex === idx
                        ? 'w-10 bg-primary shadow-[0_0_12px_rgba(14,165,233,0.5)]'
                        : 'w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/60'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Pause notice indicator */}
              {isHovered && (
                <span className="text-[10px] font-mono text-muted-foreground/60 animate-pulse">
                  Paused on hover
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function TestimonialCard({
  item,
  getInitials,
}: {
  item: typeof testimonials[0];
  getInitials: (name: string) => string;
}) {
  // Safe avatar URL helper (converts backslashes to forward slashes automatically)
  const getAvatarSrc = (src?: string) => {
    if (!src || typeof src !== 'string') return null;
    const trimmed = src.trim().replace(/\\/g, '/');
    if (!trimmed) return null;
    if (trimmed.startsWith('/') || trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      return trimmed;
    }
    return `/${trimmed}`;
  };

  const avatarSrc = getAvatarSrc(item.avatar);

  return (
    <div className="glass-panel rounded-2xl p-7 flex flex-col justify-between h-full hover-shine hover:border-primary/30 transition-all duration-300 group shadow-lg hover:shadow-primary/5 border border-border/80 min-h-[260px]">
      <div>
        {/* Top bar: Star rating & Quote icon */}
        <div className="flex items-center justify-between mb-6">
          {/* Star rating with gold/cyan glow */}
          <div className="flex items-center gap-1">
            {Array.from({ length: item.rating || 5 }).map((_, i) => (
              <svg
                key={i}
                className="w-4 h-4 text-primary fill-primary drop-shadow-[0_0_6px_rgba(14,165,233,0.4)]"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>

          {/* Watermark Quote Icon */}
          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
        </div>

        {/* Quote text */}
        <p className="text-sm text-foreground/90 font-light leading-relaxed italic mb-6">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      {/* Author info footer */}
      <div className="flex flex-col gap-4 pt-5 border-t border-border/50 mt-auto">
        <div className="flex items-center gap-3">
          {/* Avatar or Initial Badge */}
          {avatarSrc ? (
            <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border border-primary/30 group-hover:border-primary transition-colors shadow-md">
              <Image src={avatarSrc} alt={item.author} fill className="object-cover" />
            </div>
          ) : (
            <div className="w-11 h-11 rounded-full bg-primary/10 border border-primary/30 text-primary font-mono text-xs font-bold flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors shadow-md">
              {getInitials(item.author)}
            </div>
          )}

          {/* Name and Role */}
          <div className="flex flex-col min-w-0">
            <h4 className="text-sm font-semibold text-foreground tracking-tight truncate group-hover:text-primary transition-colors">
              {item.author}
            </h4>
            <p className="text-xs text-muted-foreground truncate">
              {item.role} &middot; <span className="text-muted-foreground/70">{item.organization}</span>
            </p>
          </div>

          {/* Relationship pill tag */}
          {item.relationship && (
            <span className="ml-auto text-[10px] font-mono text-primary/90 bg-primary/10 border border-primary/20 rounded-full px-2.5 py-0.5 shrink-0 hidden sm:inline-block">
              {item.relationship}
            </span>
          )}
        </div>

        {/* High-Visibility Contact Bar (Email, Phone, & LinkedIn) */}
        {(item.linkedin || item.email || item.phone || (item as any).contact) && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {/* Dedicated Email Badge */}
            {item.email && (
              <a
                href={`mailto:${item.email}`}
                className="flex items-center gap-1.5 text-xs font-mono text-primary bg-primary/10 border border-primary/30 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-lg hover:shadow-primary/30 px-3 py-1.5 rounded-lg transition-all duration-200 shrink-0 font-medium group/btn"
                title={`Email ${item.author}`}
              >
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{item.email}</span>
              </a>
            )}

            {/* Dedicated Phone Badge */}
            {item.phone && (
              <a
                href={`tel:${item.phone}`}
                className="flex items-center gap-1.5 text-xs font-mono text-foreground bg-secondary border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-lg hover:shadow-primary/30 px-3 py-1.5 rounded-lg transition-all duration-200 shrink-0 font-medium"
                title={`Call ${item.author}`}
              >
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{item.phone}</span>
              </a>
            )}

            {/* Legacy contact fallback */}
            {!(item.email || item.phone) && (item as any).contact && (
              <a
                href={(item as any).contact.includes('@') ? `mailto:${(item as any).contact}` : `tel:${(item as any).contact}`}
                className="flex items-center gap-1.5 text-xs font-mono text-primary bg-primary/10 border border-primary/30 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-lg hover:shadow-primary/30 px-3 py-1.5 rounded-lg transition-all duration-200 shrink-0 font-medium"
              >
                <span>{(item as any).contact}</span>
              </a>
            )}

            {/* LinkedIn Profile Button */}
            {item.linkedin && (
              <a
                href={item.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.author}'s LinkedIn Profile`}
                className="flex items-center gap-1.5 text-xs font-medium text-foreground bg-secondary/80 border border-border hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] hover:shadow-lg hover:shadow-[#0A66C2]/30 px-3 py-1.5 rounded-lg transition-all duration-200 shrink-0 group/li"
              >
                <svg className="w-3.5 h-3.5 fill-currentColor text-[#0A66C2] group-hover/li:text-white transition-colors" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
