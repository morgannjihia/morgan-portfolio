'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/config/siteData';

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hoverImageId, setHoverImageId] = useState<string | null>(null);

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

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-24 px-6 lg:px-12 border-t border-border"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4 block reveal-blur">
              Hands-On Work
            </span>
            <h2 className="text-4xl lg:text-6xl font-extrabold text-foreground tracking-tight">
              <span className="block char-reveal" style={{ transitionDelay: '0s' }}>Selected</span>
              <span className="block text-muted-foreground/40 char-reveal" style={{ transitionDelay: '0.1s' }}>Projects.</span>
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3 w-full md:w-auto">
            <p className="reveal-blur text-sm font-mono text-muted-foreground text-left md:text-right">
              Real lab work from ICT training
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-primary border border-primary/30 rounded-full px-3 py-1 hover:bg-primary/10 transition-colors"
            >
              View Projects Page ↗
            </Link>
          </div>
        </div>

        {/* Mobile Swipe Hint */}
        <div className="flex items-center justify-between text-xs font-mono text-muted-foreground mb-4 md:hidden">
          <span>← Swipe to explore projects →</span>
          <span className="text-[10px] text-primary bg-primary/10 border border-primary/20 rounded px-2 py-0.5">
            {projects.length} Projects
          </span>
        </div>

        {/* Mobile Horizontal Snap Carousel */}
        <div className="flex md:hidden overflow-x-auto snap-x snap-mandatory gap-4 pb-6 -mx-6 px-6 no-scrollbar">
          {projects.map((project) => (
            <div
              key={project.id}
              className="snap-center shrink-0 w-[85vw] max-w-[340px] glass-panel rounded-2xl p-5 flex flex-col justify-between border border-border/80"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs text-primary font-semibold">
                    {project.number}
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground border border-border rounded px-2 py-0.5">
                    {project.year}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono text-muted-foreground bg-secondary/50 border border-border rounded px-1.5 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <button
                  onClick={() => toggleExpand(project.id)}
                  className="w-full flex items-center justify-center gap-2 text-xs font-mono text-primary border border-primary/30 rounded-xl py-2.5 hover:bg-primary/10 transition-all"
                >
                  {expandedId === project.id ? 'Collapse Details' : 'Read Full Details'}
                </button>

                {/* Mobile Expanded detail */}
                {expandedId === project.id && (
                  <div className="mt-4 pt-4 border-t border-border flex flex-col gap-3 text-left">
                    {project.images && project.images.length > 0 && (
                      <div className="relative w-full h-44 rounded-xl overflow-hidden border border-border">
                        <Image
                          src={project.images[0]}
                          alt={project.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <p className="text-xs font-mono text-muted-foreground leading-relaxed">
                      {project.expandedDescription}
                    </p>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-primary border border-primary/40 rounded-lg py-2 text-center"
                      >
                        View Live Site ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Accordion List */}
        <div className="hidden md:flex flex-col w-full">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative border-t border-border hover:bg-white/[0.02] transition-colors duration-300"
              onMouseEnter={() => setHoverImageId(project.id)}
              onMouseLeave={() => setHoverImageId(null)}
            >
              {/* Main row */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between px-4 pt-8 pb-4 gap-4">
                <div className="flex items-start lg:items-center gap-6 lg:w-3/5">
                  <span className="font-mono text-xs text-muted-foreground/50 group-hover:text-primary transition-colors shrink-0 pt-1 lg:pt-0">
                    {project.number}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl lg:text-3xl font-sans font-light text-secondary-foreground group-hover:text-foreground transition-colors duration-500 tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 lg:w-2/5 lg:justify-end flex-wrap">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono text-muted-foreground border border-border rounded px-2 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-mono text-muted-foreground/50">
                    {project.year}
                  </span>
                  <button
                    onClick={() => toggleExpand(project.id)}
                    className="flex items-center gap-2 text-xs font-mono text-primary border border-primary/30 rounded px-3 py-1.5 hover:bg-primary/10 transition-all duration-200 shrink-0"
                    aria-expanded={expandedId === project.id}
                  >
                    {expandedId === project.id ? 'Collapse' : 'Read more'}
                    <svg
                      className={`w-3 h-3 transition-transform duration-300 ${
                        expandedId === project.id ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Expandable detail section */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expandedId === project.id ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-4 pb-8 ml-0 lg:ml-12">
                  <div className="mb-6 max-w-2xl">
                    {project.images && project.images.length > 0 ? (
                      <div className="flex flex-col gap-3">
                        {project.images.length > 1 && (
                          <span className="text-[10px] font-mono text-primary bg-primary/10 border border-primary/20 rounded px-2 py-0.5 self-start">
                            {project.images.length} Photos
                          </span>
                        )}
                        <div className={`grid gap-3 ${project.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                          {project.images.map((src, i) => (
                            <div key={i} className="relative w-full h-56 rounded-xl overflow-hidden border border-border shadow-lg">
                              <Image
                                src={src}
                                alt={`${project.title} — photo ${i + 1}`}
                                fill
                                sizes="(max-width: 768px) 100vw, 336px"
                                className="object-contain bg-black/20"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="project-image-placeholder">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="opacity-40">
                          <rect x="3" y="3" width="18" height="18" rx="2"/>
                          <circle cx="8.5" cy="8.5" r="1.5"/>
                          <polyline points="21 15 16 10 5 21"/>
                        </svg>
                        <span className="opacity-60">Add image paths in siteData.tsx to show project photos here</span>
                      </div>
                    )}
                  </div>

                  {project.videos && project.videos.length > 0 && (
                    <div className="mb-6 max-w-2xl flex flex-col gap-3">
                      {project.videos.length > 1 && (
                        <span className="text-[10px] font-mono text-primary bg-primary/10 border border-primary/20 rounded px-2 py-0.5 self-start">
                          {project.videos.length} Videos
                        </span>
                      )}
                      {project.videos.map((src, i) => (
                        <div key={i} className="rounded-xl overflow-hidden border border-border shadow-lg bg-black/30">
                          <video
                            controls
                            className="w-full max-h-64 object-contain"
                            preload="metadata"
                          >
                            <source src={src} type="video/mp4" />
                            Your browser does not support the video tag.
                          </video>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="glass-panel rounded-lg p-5 max-w-2xl">
                    <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap leading-relaxed">
                      {project.expandedDescription}
                    </pre>
                  </div>

                  {project.link && (
                    <div className="mt-4 max-w-2xl">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-mono text-primary border border-primary/40 rounded-lg px-4 py-2.5 hover:bg-primary/10 hover:border-primary/70 transition-all duration-200 group/link"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                          <polyline points="15 3 21 3 21 9"/>
                          <line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                        View Live Site
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Bottom border */}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
}