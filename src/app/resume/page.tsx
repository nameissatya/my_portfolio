import type { Metadata } from 'next'
import Link from 'next/link'
import {
  personalInfo,
  skillCategories,
  experiences,
  projects,
  education,
} from '@/data/portfolio'
import PrintResumeButton from '@/components/ui/PrintResumeButton'
import { ArrowLeft, Mail, Github, Linkedin, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Resume | Venkata Satyanarayana Agravarapu',
  description:
    'Printable resume of Venkata Satyanarayana Agravarapu — Software Development Engineer I (SDE I) with 4+ years of Full-Stack experience.',
}

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Top Action Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary hover:text-accent-cyan transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Portfolio
          </Link>
          <PrintResumeButton />
        </div>

        {/* Printable Sheet */}
        <main className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-10 space-y-8 print:border-0 print:bg-white print:text-slate-900 print:p-0">
          <header className="border-b border-border-subtle pb-6 print:border-slate-300">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-text-primary print:text-slate-900">
              {personalInfo.fullName}
            </h1>
            <p className="font-mono text-sm text-accent-cyan mt-1 print:text-sky-700">
              {personalInfo.role} · {personalInfo.headline} ({personalInfo.experience})
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-text-secondary print:text-slate-700">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-1.5 hover:text-accent-cyan"
              >
                <Mail size={12} aria-hidden="true" />
                {personalInfo.email}
              </a>
              <a
                href={personalInfo.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent-cyan"
              >
                <Globe size={12} aria-hidden="true" />
                nameissatya.vercel.app
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent-cyan"
              >
                <Github size={12} aria-hidden="true" />
                github.com/nameissatya
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent-cyan"
              >
                <Linkedin size={12} aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </header>

          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent-cyan mb-2 print:text-sky-700">
              Summary
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed print:text-slate-700">
              {personalInfo.bio}
            </p>
          </section>

          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent-cyan mb-3 print:text-sky-700">
              Technical Skills
            </h2>
            <div className="space-y-2 text-sm">
              {skillCategories.map((cat) => (
                <p key={cat.id} className="text-text-secondary print:text-slate-700">
                  <span className="font-semibold text-text-primary print:text-slate-900">
                    {cat.label}:{' '}
                  </span>
                  {cat.items.join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent-cyan mb-3 print:text-sky-700">
              Experience
            </h2>
            {experiences.map((exp) => (
              <div key={exp.role} className="space-y-2">
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-base text-text-primary print:text-slate-900">
                      {exp.role} — {exp.company}
                    </h3>
                    <p className="font-mono text-xs text-text-muted print:text-slate-600">
                      {exp.location} · {exp.workMode}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-text-secondary print:text-slate-700">
                    {exp.period} ({exp.duration})
                  </span>
                </div>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-text-secondary print:text-slate-700">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent-cyan mb-3 print:text-sky-700">
              Selected Projects
            </h2>
            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p.slug} className="text-sm">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-semibold text-text-primary print:text-slate-900">
                      {p.title} — {p.tagline}
                    </span>
                    <span className="font-mono text-xs text-text-muted print:text-slate-600">
                      {p.tech.slice(0, 4).join(' · ')}
                    </span>
                  </div>
                  <p className="text-text-secondary mt-0.5 print:text-slate-700">{p.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent-cyan mb-2 print:text-sky-700">
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.institution} className="flex flex-wrap justify-between gap-2 text-sm">
                <span className="text-text-primary font-medium print:text-slate-900">
                  {edu.degree} in {edu.field} — {edu.institution}
                </span>
                <span className="font-mono text-xs text-text-muted print:text-slate-600">
                  {edu.period}
                </span>
              </div>
            ))}
          </section>
        </main>
      </div>
    </div>
  )
}
