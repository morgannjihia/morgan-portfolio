'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { experience, experienceHeader } from '@/config/siteData';

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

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
    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-16 md:py-24 px-5 lg:px-12 border-t border-border bg-secondary/30"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

        {/* Left: Heading & Quick Highlights — sticky on desktop only */}
        <div className="lg:col-span-4 lg:sticky lg:top-32 flex flex-col gap-5">
          <div>
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3 block reveal-blur">
              {experienceHeader.sectionTag}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-[0.9] mb-4">
              <span className="block char-reveal" style={{ transitionDelay: '0s' }}>{experienceHeader.titleLine1}</span>
              <span className="block text-muted-foreground/40 char-reveal" style={{ transitionDelay: '0.1s' }}>{experienceHeader.titleLine2}</span>
            </h2>
            <p className="text-sm text-muted-foreground font-light leading-relaxed reveal-blur mb-4">
              {experienceHeader.description}
            </p>
            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-primary border border-primary/30 rounded-full px-3 py-1 hover:bg-primary/10 transition-colors self-start"
            >
              View Experience Page ↗
            </Link>
          </div>

          {/* Quick Stats / Focus Areas Glass Widget */}
          {experienceHeader.highlights && experienceHeader.highlights.length > 0 && (
            <div className="glass-panel rounded-xl p-4 sm:p-5 border border-primary/20 flex flex-col gap-3 reveal-blur">
              <span className="text-xs font-mono text-primary uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                {experienceHeader.highlightsTitle || 'Quick Summary'}
              </span>
              <div className="flex flex-col gap-2 text-xs text-secondary-foreground font-light">
                {experienceHeader.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Timeline entries */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {experience.map((item) => {
            const isExpanded = expandedItems[item.id] ?? true;

            return (
              <div key={item.id} className="glass-panel rounded-xl p-6 hover-shine hover:border-primary/20 transition-all duration-300 group">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between sm:justify-start gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${item.dotColor}`} />
                        <span className="text-xs font-mono text-primary uppercase tracking-widest">{item.type}</span>
                      </div>

                      {/* Mobile toggle button */}
                      {item.bullets.length > 0 && (
                        <button
                          onClick={() => toggleExpand(item.id)}
                          className="sm:hidden text-[10px] font-mono text-primary border border-primary/30 rounded px-2 py-0.5"
                        >
                          {isExpanded ? 'Hide' : 'Expand'}
                        </button>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground tracking-tight">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.institution}</p>
                    {item.startDate && (
                      <p className="text-xs font-mono text-muted-foreground/60">Started: {item.startDate}</p>
                    )}
                  </div>
                  {item.status && (
                    <span className={`${item.statusStyle} text-xs font-mono px-3 py-1.5 rounded-full shrink-0 self-start`}>
                      {item.status}
                    </span>
                  )}
                </div>

                {/* Bullet list */}
                {item.bullets.length > 0 && (
                  <ul className={`flex flex-col gap-2 mt-2 transition-all ${isExpanded ? 'block' : 'hidden sm:flex'}`}>
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <span className="text-primary mt-0.5 shrink-0">›</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}