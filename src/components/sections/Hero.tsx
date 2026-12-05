'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { personalInfo } from '@/data/portfolio'
import { Github, Linkedin, Mail, ArrowDown, ChevronRight, FileText } from 'lucide-react'

const roles = [
  'Software Development Engineer I (SDE I)',
  'Full-Stack .NET & React Developer',
  'C# · ASP.NET Core · Next.js Engineer',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState(roles[0])
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      setDisplayed(roles[0])
      return
    }

    const currentRole = roles[roleIndex]
    let timeoutId: ReturnType<typeof setTimeout>

    if (!isDeleting && displayed === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), 2200)
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    } else {
      const nextText = isDeleting
        ? currentRole.slice(0, displayed.length - 1)
        : currentRole.slice(0, displayed.length + 1)

      timeoutId = setTimeout(() => setDisplayed(nextText), isDeleting ? 28 : 55)
    }

    return () => clearTimeout(timeoutId)
  }, [displayed, isDeleting, roleIndex])

  return (
    <section className="relative min-h-[calc(100vh-1rem)] flex items-center justify-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      {/* Midnight-navy radial glow & grid */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[540px] max-w-full h-72 rounded-full bg-accent-blue/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute inset-0 grid-bg opacity-70 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent-cyan/30 bg-bg-secondary/90 mb-7 max-w-full">
          <span
            className="w-2 h-2 rounded-full bg-accent-emerald shrink-0 animate-pulse"
            aria-hidden="true"
          />
          <span className="font-mono text-xs text-accent-sky leading-snug">
            Open to Full-Stack Opportunities · {personalInfo.location}
          </span>
        </div>

        {/* Full Name in H1 */}
        <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight text-text-primary mb-4">
          {personalInfo.firstName}{' '}
          <span className="bg-gradient-to-r from-accent-cyan via-accent-sky to-blue-400 bg-clip-text text-transparent">
            {personalInfo.middleAndLast}
          </span>
        </h1>

        {/* Typewriter Role Line */}
        <div
          className="mb-6 min-h-[2.25rem] flex items-center justify-center flex-wrap"
          aria-live="polite"
        >
          <span className="font-mono text-base sm:text-xl text-accent-cyan mr-2">&gt;</span>
          <span className="font-mono text-base sm:text-xl text-text-secondary">{displayed}</span>
          <span
            className="font-mono text-base sm:text-xl text-accent-cyan ml-0.5 animate-pulse"
            aria-hidden="true"
          >
            _
          </span>
        </div>

        {/* Verified Summary Metrics */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-7">
          {[
            { label: 'Experience', value: personalInfo.experience },
            { label: 'Role', value: 'SDE I @ Zenwork, Inc' },
            { label: 'Core Stack', value: '.NET Core · React · Next.js · SQL Server' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 font-mono text-xs sm:text-sm">
              <span className="text-accent-cyan" aria-hidden="true">
                /
              </span>
              <span className="text-text-muted">{item.label}:</span>
              <span className="text-text-primary font-medium">{item.value}</span>
            </div>
          ))}
        </div>

        {/* Bio */}
        <p className="max-w-2xl mx-auto text-text-secondary text-base sm:text-lg leading-relaxed mb-9">
          {personalInfo.bio}
        </p>

        {/* Primary CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-14">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group inline-flex items-center gap-2 px-6 py-3 bg-accent-cyan text-bg-primary font-mono text-sm font-semibold rounded-lg hover:bg-accent-sky transition-colors shadow-lg shadow-accent-cyan/20"
          >
            Explore Projects
            <ChevronRight
              size={15}
              className="group-hover:translate-x-0.5 transition-transform"
              aria-hidden="true"
            />
          </a>

          <Link
            href="/resume"
            className="inline-flex items-center gap-2 px-5 py-3 border border-border-default bg-bg-secondary/80 text-text-primary font-mono text-sm rounded-lg hover:border-accent-cyan/50 hover:text-accent-cyan transition-colors"
          >
            <FileText size={15} aria-hidden="true" />
            View Resume
          </Link>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 px-5 py-3 border border-border-subtle text-text-secondary font-mono text-sm rounded-lg hover:border-border-hover hover:text-text-primary transition-colors"
          >
            Get In Touch
          </a>

          <div className="flex items-center gap-2 sm:ml-1">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in new tab)"
              className="p-3 border border-border-subtle bg-bg-secondary/60 rounded-lg text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/50 transition-colors"
            >
              <Github size={17} aria-hidden="true" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in new tab)"
              className="p-3 border border-border-subtle bg-bg-secondary/60 rounded-lg text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/50 transition-colors"
            >
              <Linkedin size={17} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label={`Send email to ${personalInfo.email}`}
              className="p-3 border border-border-subtle bg-bg-secondary/60 rounded-lg text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/50 transition-colors"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="inline-flex flex-col items-center gap-1.5 text-text-muted hover:text-accent-cyan transition-colors"
        >
          <span className="font-mono text-xs">Scroll to explore</span>
          <ArrowDown size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
