'use client'

import { useState, useEffect } from 'react'
import { personalInfo } from '@/lib/utils'
import { Menu, X, Terminal } from 'lucide-react'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#stack', label: 'Tech Stack' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = navLinks.map((l) => l.href.replace('#', ''))
      for (const section of sections.reverse()) {
        const el = document.getElementById(section)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const target = document.querySelector(href)
    target?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bg-primary/90 backdrop-blur-md border-b border-border-subtle shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded border border-accent-green/50 flex items-center justify-center bg-accent-green/10 group-hover:bg-accent-green/20 transition-all duration-300">
            <Terminal size={14} className="text-accent-green" />
          </div>
          <span className="font-mono text-sm text-text-primary">
            <span className="text-accent-green">{'>'}</span>
            <span className="text-text-secondary">{personalInfo.shortName}</span>
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '')
            return (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative px-3 py-1.5 font-mono text-xs transition-all duration-200 rounded ${
                  isActive
                    ? 'text-accent-green'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-accent-green rounded-r-full" />
                )}
                <span className="text-text-muted mr-1">{'/'}</span>
                {link.label}
              </button>
            )
          })}
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 px-4 py-1.5 font-mono text-xs border border-accent-green/50 text-accent-green rounded hover:bg-accent-green/10 transition-all duration-200"
          >
            GitHub ↗
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-text-secondary hover:text-text-primary p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-bg-secondary/95 backdrop-blur-md border-b border-border-subtle">
          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left px-3 py-2.5 font-mono text-sm text-text-secondary hover:text-accent-green transition-colors duration-200 border-l-2 border-transparent hover:border-accent-green"
              >
                <span className="text-text-muted mr-2">{'>'}</span>
                {link.label}
              </button>
            ))}
            <div className="pt-2 mt-2 border-t border-border-subtle flex gap-3">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
                className="font-mono text-xs text-accent-green hover:underline">GitHub ↗</a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
                className="font-mono text-xs text-accent-cyan hover:underline">LinkedIn ↗</a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
