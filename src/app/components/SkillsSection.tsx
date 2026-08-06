'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { skills } from '@/config/siteData';

const categories = ['All', 'Hardware', 'Networking', 'Support', 'Web Dev'];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    // Immediately mark visible (Skills is above the fold on most screens)
    if (sectionRef.current) sectionRef.current.classList.add('is-visible');
    if (gridRef.current) gridRef.current.classList.add('is-visible');

    // Also observe so it re-triggers when scrolling back up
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

  const filteredSkills = skills.filter((skill) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Hardware') return skill.title.toLowerCase().includes('hardware') || skill.description.toLowerCase().includes('hardware');
    if (activeCategory === 'Networking') return skill.title.toLowerCase().includes('network') || skill.title.toLowerCase().includes('lan') || skill.description.toLowerCase().includes('network');
    if (activeCategory === 'Support') return skill.title.toLowerCase().includes('support') || skill.title.toLowerCase().includes('os') || skill.title.toLowerCase().includes('troubleshooting');
    if (activeCategory === 'Web Dev') return skill.title.toLowerCase().includes('web') || skill.description.toLowerCase().includes('web');
    return true;
  });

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

        {/* Mobile Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-md shadow-primary/20'
                  : 'bg-secondary/40 text-muted-foreground border-border hover:border-primary/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bento grid */}
        <div
          ref={gridRef}
          className="stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-3"
        >
          {filteredSkills.map((skill) => {
            const responsiveSpan = skill.colSpan === 'col-span-2' ? 'col-span-1 sm:col-span-2' : 'col-span-1';

            return (
              <div
                key={skill.id}
                className={`${responsiveSpan} group relative glass-panel rounded-xl p-5 sm:p-6 flex flex-col gap-4 hover-shine hover:border-primary/20 transition-all duration-500 hover:bg-white/[0.03] cursor-default`}
              >
                {/* Bottom border reveal on hover */}
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-xl" />

                {/* Tag */}
                {skill.tag && (
                  <span className="absolute top-4 right-4 text-[10px] font-mono text-primary bg-primary/10 border border-primary/20 rounded px-1.5 py-0.5">
                    {skill.tag}
                  </span>
                )}

                {/* Icon */}
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors duration-300">
                  {skill.icon}
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="text-sm font-semibold text-foreground tracking-tight">
                    {skill.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-light leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                {/* View site link */}
                {(skill as { link?: string }).link && (
                  <a
                    href={(skill as { link?: string }).link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono text-primary border border-primary/30 rounded px-2.5 py-1.5 hover:bg-primary/10 hover:border-primary/60 transition-all duration-200 self-start group/lnk"
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                    View Site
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