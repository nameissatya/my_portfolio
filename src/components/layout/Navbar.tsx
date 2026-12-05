'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { personalInfo } from '@/data/portfolio'
import { Menu, X, Terminal, FileText, ArrowUpRight } from 'lucide-react'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#github', label: 'GitHub' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36)

      const sections = navLinks.map((l) => l.href.slice(1))
      let current = ''
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el && window.scrollY >= el.offsetTop - 140) {
          current = section
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const target = document.querySelector(href)
    target?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bg-primary/90 backdrop-blur-md border-b border-border-subtle shadow-lg shadow-black/30'
          : 'bg-bg-primary/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Scroll to top"
        >
          <span className="w-8 h-8 rounded-lg border border-accent-cyan/40 flex items-center justify-center bg-accent-cyan/10 group-hover:bg-accent-cyan/20 transition-colors">
            <Terminal size={15} className="text-accent-cyan" aria-hidden="true" />
          </span>
          <span className="font-mono text-sm font-semibold text-text-primary">
            <span className="text-accent-cyan">&gt;</span> {personalInfo.shortName}
          </span>
        </button>

        {/* Desktop Links (lg+ prevents 768px tablet wrapping) */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1)
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.href)
                }}
                className={`px-3 py-1.5 font-mono text-xs rounded-md transition-colors ${
                  isActive
                    ? 'text-accent-cyan bg-accent-cyan/10'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/70'
                }`}
              >
                {link.label}
              </a>
            )
          })}

          <div className="h-4 w-px bg-border-subtle mx-2" aria-hidden="true" />

          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs text-text-secondary hover:text-text-primary border border-border-subtle hover:border-border-hover rounded-md transition-colors"
          >
            <FileText size={13} aria-hidden="true" />
            Resume
          </Link>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1.5 inline-flex items-center gap-1 px-3.5 py-1.5 font-mono text-xs font-medium bg-accent-cyan/10 border border-accent-cyan/40 text-accent-cyan rounded-md hover:bg-accent-cyan/20 transition-colors"
          >
            GitHub
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        {/* Tablet & Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 font-mono text-xs text-accent-cyan border border-accent-cyan/30 rounded-md hover:bg-accent-cyan/10 transition-colors"
          >
            <FileText size={12} aria-hidden="true" />
            Resume
          </Link>
          <button
            type="button"
            className="p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-colors"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-bg-secondary/95 backdrop-blur-md border-b border-border-subtle">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.href)
                }}
                className="px-3 py-2.5 font-mono text-sm text-text-secondary hover:text-accent-cyan hover:bg-bg-tertiary/60 rounded-md transition-colors"
              >
                <span className="text-accent-cyan mr-2">&gt;</span>
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-border-subtle flex flex-wrap items-center gap-4 px-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-accent-cyan hover:underline inline-flex items-center gap-1"
              >
                GitHub <ArrowUpRight size={12} aria-hidden="true" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-text-secondary hover:text-accent-cyan hover:underline inline-flex items-center gap-1"
              >
                LinkedIn <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
