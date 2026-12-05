'use client'

import Link from 'next/link'
import { personalInfo } from '@/data/portfolio'
import { Terminal, Github, Linkedin, Mail, ArrowUp, FileText } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="no-print border-t border-border-subtle bg-bg-secondary/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg border border-accent-cyan/40 flex items-center justify-center bg-accent-cyan/10">
              <Terminal size={15} className="text-accent-cyan" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-sm font-semibold text-text-primary">
                <span className="text-accent-cyan">&gt;</span> {personalInfo.shortName}.dev
              </p>
              <p className="font-mono text-xs text-text-muted">
                {personalInfo.role} · {personalInfo.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent-cyan transition-colors"
            >
              <Github size={14} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent-cyan transition-colors"
            >
              <Linkedin size={14} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent-cyan transition-colors"
            >
              <Mail size={14} aria-hidden="true" />
              <span>Email</span>
            </a>
            <Link
              href="/resume"
              className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent-cyan transition-colors"
            >
              <FileText size={14} aria-hidden="true" />
              <span>Resume</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent-cyan transition-colors group"
          >
            <span>Back to top</span>
            <ArrowUp
              size={13}
              className="group-hover:-translate-y-0.5 transition-transform"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-border-subtle text-center">
          <p className="font-mono text-xs text-text-muted">
            Built with Next.js · TypeScript · Tailwind CSS · {new Date().getFullYear()} ·{' '}
            {personalInfo.fullName}
          </p>
        </div>
      </div>
    </footer>
  )
}
