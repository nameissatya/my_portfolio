'use client'

import { personalInfo } from '@/lib/utils'
import { Terminal, Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded border border-accent-green/50 flex items-center justify-center bg-accent-green/10">
              <Terminal size={14} className="text-accent-green" />
            </div>
            <div>
              <p className="font-mono text-sm text-text-primary">
                <span className="text-accent-green">{'>'}</span> {personalInfo.shortName}.dev
              </p>
              <p className="font-mono text-xs text-text-muted">
                {personalInfo.role} · {personalInfo.location}
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent-green transition-colors duration-200">
              <Github size={14} />
              <span>GitHub</span>
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent-cyan transition-colors duration-200">
              <Linkedin size={14} />
              <span>LinkedIn</span>
            </a>
            <a href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent-orange transition-colors duration-200">
              <Mail size={14} />
              <span>Email</span>
            </a>
          </div>

          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent-green transition-colors duration-200 group"
          >
            <span>Back to top</span>
            <ArrowUp size={12} className="group-hover:-translate-y-1 transition-transform duration-200" />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-border-subtle text-center">
          <p className="font-mono text-xs text-text-muted">
            <span className="text-accent-green">// </span>
            Built with Next.js · TypeScript · Tailwind CSS
            <span className="text-text-muted mx-2">·</span>
            <span className="text-text-secondary">{new Date().getFullYear()}</span>
            <span className="text-accent-green"> ✦ </span>
            {personalInfo.fullName}
          </p>
        </div>
      </div>
    </footer>
  )
}
