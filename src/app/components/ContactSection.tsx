'use client';

import React, { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { contactData } from '@/config/siteData';

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    
    setStatus('loading');
    
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ''
      );
      setStatus('success');
      formRef.current.reset();
    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus('error');
    }
  };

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

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 px-6 lg:px-12 border-t border-border"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

        {/* Left: Heading and Contact Info */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <span className="text-xs font-mono text-primary uppercase tracking-widest mb-4 block reveal-blur">
              Get In Touch
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-[0.9] mb-6">
              <span className="block char-reveal" style={{ transitionDelay: '0s' }}>Let&apos;s</span>
              <span className="block text-muted-foreground/40 char-reveal" style={{ transitionDelay: '0.1s' }}>Connect.</span>
            </h2>
            <p className="text-sm text-muted-foreground font-light leading-relaxed reveal-blur">
              {contactData.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-4 reveal-blur">
              <a
              href={`mailto:${contactData.email}`}
              className="group flex items-center gap-4 reveal-blur"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors duration-300 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-1">Email</p>
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{contactData.email}</p>
              </div>
            </a>

            <div className="group flex items-center gap-4 reveal-blur">
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-1">Location</p>
                <p className="text-sm font-medium text-foreground">{contactData.location}</p>
              </div>
            </div>

            {/* LinkedIn */}
            {contactData.linkedin && (
              <a
                href={contactData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 reveal-blur"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors duration-300 shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-1">LinkedIn</p>
                  <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">Connect on LinkedIn</p>
                </div>
              </a>
            )}

            {/* GitHub */}
            {contactData.github && (
              <a
                href={contactData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 reveal-blur"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors duration-300 shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-1">GitHub</p>
                  <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">View GitHub Profile</p>
                </div>
              </a>
            )}
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7 reveal-blur">
          {status === 'success' ? (
            <div className="glass-panel rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4 h-full min-h-[400px]">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-2">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-foreground">Message Sent!</h3>
              <p className="text-muted-foreground max-w-sm">Thank you for reaching out. I&apos;ll get back to you as soon as possible.</p>
              <button onClick={() => setStatus('idle')} className="mt-4 px-6 py-2 rounded-lg border border-border text-foreground hover:bg-white/5 transition-colors">
                Send another message
              </button>
            </div>
          ) : (
            <form ref={formRef} className="glass-panel rounded-2xl p-8 flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="user_name" className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Name</label>
                  <input type="text" id="user_name" name="user_name" required placeholder="Your Name" className="bg-input border border-border rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="user_email" className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Email</label>
                  <input type="email" id="user_email" name="user_email" required placeholder="you@example.com" className="bg-input border border-border rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Subject</label>
                <input type="text" id="subject" name="subject" required placeholder="How can I help you?" className="bg-input border border-border rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Message</label>
                <textarea id="message" name="message" required rows={5} placeholder="Your message here..." className="bg-input border border-border rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"></textarea>
              </div>

              {status === 'error' && (
                <p className="text-red-400 text-sm">Failed to send message. Please check your connection and try again.</p>
              )}

              <button type="submit" disabled={status === 'loading'} className="mt-2 self-start px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-accent transition-colors shadow-lg flex items-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed">
                {status === 'loading' ? 'Sending...' : 'Send Message'}
                {status !== 'loading' && (
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                )}
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
