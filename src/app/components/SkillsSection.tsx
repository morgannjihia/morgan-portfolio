'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { skills } from '@/config/siteData';

const categories = ['All', 'Hardware', 'Networking', 'Support', 'Web Dev'];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedSkillId, setExpandedSkillId] = useState<string | null>(null);

  useEffect(() => {
    if (sectionRef.current) sectionRef.current.classList.add('is-visible');
    if (gridRef.current) gridRef.current.classList.add('is-visible');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    if (gridRef.current) observer.observe(gridRef.current);

    return () => observer.disconnect();
  }, []);

  const getCountForCategory = (cat: string) => {
    if (cat === 'All') return skills.length;
    return skills.filter((skill) => {
      const title = skill.title.toLowerCase();
      const desc = skill.description.toLowerCase();
      if (cat === 'Hardware') return title.includes('hardware') || desc.includes('hardware');
      if (cat === 'Networking') return title.includes('network') || title.includes('lan') || desc.includes('network');
      if (cat === 'Support') return title.includes('support') || title.includes('os') || title.includes('troubleshooting');
      if (cat === 'Web Dev') return title.includes('web') || desc.includes('web');
      return true;
    }).length;
  };

  const filteredSkills = skills.filter((skill) => {
    if (activeCategory === 'All') return true;
    const title = skill.title.toLowerCase();
    const desc = skill.description.toLowerCase();
    if (activeCategory === 'Hardware') return title.includes('hardware') || desc.includes('hardware');
    if (activeCategory === 'Networking') return title.includes('network') || title.includes('lan') || desc.includes('network');
    if (activeCategory === 'Support') return title.includes('support') || title.includes('os') || title.includes('troubleshooting');
    if (activeCategory === 'Web Dev') return title.includes('web') || desc.includes('web');
    return true;
  });

  const toggleExpand = (id: string) => {
    setExpandedSkillId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-24 px-6 lg:px-12 border-t border-border"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4 block reveal-blur">
              Technical Competencies
            </span>
            <h2 className="text-4xl lg:text-6xl font-extrabold text-foreground tracking-tight leading-[0.9]">
              <span className="block">
                <span className="char-reveal" style={{ transitionDelay: '0s' }}>W</span>
                <span className="char-reveal" style={{ transitionDelay: '0.02s' }}>h</span>
                <span className="char-reveal" style={{ transitionDelay: '0.04s' }}>a</span>
                <span className="char-reveal" style={{ transitionDelay: '0.06s' }}>t</span>
                <span className="char-reveal" style={{ transitionDelay: '0.08s' }}>&nbsp;</span>
                <span className="char-reveal" style={{ transitionDelay: '0.10s' }}>I</span>
              </span>
              <span className="block text-muted-foreground/40">
                <span className="char-reveal" style={{ transitionDelay: '0.15s' }}>K</span>
                <span className="char-reveal" style={{ transitionDelay: '0.17s' }}>n</span>
                <span className="char-reveal" style={{ transitionDelay: '0.19s' }}>o</span>
                <span className="char-reveal" style={{ transitionDelay: '0.21s' }}>w</span>
              </span>
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3 w-full md:w-auto">
            <p className="reveal-blur text-sm font-mono text-muted-foreground text-left md:text-right">
              // HARDWARE // NETWORKS // SUPPORT
            </p>
            <Link
              href="/skills"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-primary border border-primary/30 rounded-full px-3 py-1 hover:bg-primary/10 transition-colors"
            >
              View Skills Page ↗
            </Link>
          </div>
        </div>

        {/* Sticky Mobile/Tablet Filter Pills with Counts */}
        <div className="sticky top-20 z-30 bg-background/80 backdrop-blur-md py-3 -mx-6 px-6 lg:mx-0 lg:px-0 mb-8 border-y border-border/50 lg:border-none">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {categories.map((cat) => {
              const count = getCountForCategory(cat);
              const isActive = activeCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono whitespace-nowrap transition-all duration-200 border flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-md shadow-primary/20 scale-105'
                      : 'bg-secondary/40 text-muted-foreground border-border hover:border-primary/40'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-black/20 text-primary-foreground' : 'bg-primary/10 text-primary'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact 2-column mobile/tablet grid, 4-column desktop */}
        <div
          ref={gridRef}
          className="stagger-grid grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {filteredSkills.map((skill) => {
            const isExpanded = expandedSkillId === skill.id;

            return (
              <div
                key={skill.id}
                onClick={() => toggleExpand(skill.id)}
                className={`group relative glass-panel rounded-xl p-3.5 sm:p-5 flex flex-col justify-between hover-shine hover:border-primary/30 transition-all duration-300 cursor-pointer ${
                  isExpanded ? 'border-primary/50 bg-white/[0.04] col-span-2 sm:col-span-2' : ''
                }`}
              >
                {/* Bottom border reveal */}
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-b-xl" />

                <div>
                  <div className="flex items-start justify-between mb-3 gap-2">
                    {/* Icon */}
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors shrink-0">
                      {skill.icon}
                    </div>

                    {/* Tag */}
                    {skill.tag && (
                      <span className="text-[9px] sm:text-[10px] font-mono text-primary bg-primary/10 border border-primary/20 rounded px-1.5 py-0.5 truncate max-w-[100px]">
                        {skill.tag}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xs sm:text-sm font-semibold text-foreground tracking-tight leading-snug mb-1.5">
                    {skill.title}
                  </h3>

                  {/* Description — compact truncation on mobile unless expanded */}
                  <p className={`text-[11px] sm:text-xs text-muted-foreground font-light leading-relaxed ${isExpanded ? '' : 'line-clamp-2 lg:line-clamp-none'}`}>
                    {skill.description}
                  </p>
                </div>

                {/* Mobile Tap-to-expand indicator */}
                <div className="mt-3 pt-2 border-t border-border/40 flex items-center justify-between text-[10px] font-mono text-primary">
                  <span className="opacity-80 lg:hidden">{isExpanded ? 'Tap to close' : 'Tap for details'}</span>
                  <svg
                    className={`w-3 h-3 transition-transform duration-300 lg:hidden ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* View site link */}
                {(skill as { link?: string }).link && isExpanded && (
                  <a
                    href={(skill as { link?: string }).link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-mono text-primary border border-primary/30 rounded px-2.5 py-1.5 hover:bg-primary/10 transition-all self-start"
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                    View Site ↗
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}