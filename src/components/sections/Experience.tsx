'use client'

import { useInView } from '@/hooks/useInView'
import { experiences, education } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'
import { MapPin, Calendar, GraduationCap, CheckCircle2, Building2 } from 'lucide-react'

export default function Experience() {
  const { ref, isInView } = useInView({ threshold: 0.08 })

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 relative overflow-hidden"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div
        className="absolute right-0 bottom-0 w-72 h-72 bg-accent-blue/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div
        className={`max-w-5xl mx-auto px-4 sm:px-6 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionHeading
          eyebrow="// 03. experience_&_education"
          title="Work History &"
          highlight="Education"
        />

        <div className="relative space-y-6">
          {/* Timeline line */}
          <div
            className="hidden md:block absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-accent-cyan/60 via-accent-blue/30 to-transparent"
            aria-hidden="true"
          />

          {/* Experience Cards */}
          {experiences.map((exp) => (
            <div key={`${exp.company}-${exp.role}`} className="relative md:pl-16">
              <div
                className="hidden md:flex absolute left-4 top-7 w-4 h-4 rounded-full border-2 border-accent-cyan bg-bg-primary items-center justify-center"
                aria-hidden="true"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              </div>

              <article className="rounded-xl border border-border-subtle bg-bg-secondary overflow-hidden hover:border-border-hover transition-colors">
                <div className="p-6 border-b border-border-subtle">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-cyan uppercase tracking-wider">
                          <Building2 size={13} aria-hidden="true" />
                          {exp.type} · {exp.workMode}
                        </span>
                        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full border border-accent-emerald/30 text-accent-emerald bg-accent-emerald/10">
                          Current Role
                        </span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary">
                        {exp.role}
                      </h3>
                      <p className="font-mono text-sm text-accent-sky mt-1">{exp.company}</p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
                      <div className="flex items-center gap-1.5 font-mono text-xs text-text-secondary">
                        <Calendar size={12} className="text-accent-cyan" aria-hidden="true" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-mono text-xs text-text-muted">
                        <MapPin size={12} aria-hidden="true" />
                        <span>{exp.location}</span>
                      </div>
                      <span className="inline-block w-fit font-mono text-xs px-2.5 py-0.5 bg-accent-blue/15 text-accent-sky rounded border border-accent-cyan/25">
                        {exp.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                    {exp.description}
                  </p>

                  <div>
                    <p className="font-mono text-xs text-text-muted uppercase tracking-wider mb-3">
                      Core Responsibilities &amp; Stack
                    </p>
                    <ul className="space-y-2.5">
                      {exp.responsibilities.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-text-secondary leading-relaxed"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-accent-cyan shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.tech.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-1 rounded-md bg-bg-tertiary border border-border-subtle text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          ))}

          {/* Education Card */}
          {education.map((edu) => (
            <div key={edu.institution} className="relative md:pl-16">
              <div
                className="hidden md:flex absolute left-4 top-7 w-4 h-4 rounded-full border-2 border-border-default bg-bg-primary items-center justify-center"
                aria-hidden="true"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-text-muted" />
              </div>

              <article className="rounded-xl border border-border-subtle bg-bg-secondary/80 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-border-hover transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center shrink-0">
                    <GraduationCap size={18} className="text-accent-cyan" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-accent-cyan uppercase tracking-wider">
                      Education
                    </p>
                    <h3 className="font-display text-lg font-bold text-text-primary mt-0.5">
                      {edu.degree} — {edu.field}
                    </h3>
                    <p className="text-sm text-text-secondary mt-0.5">{edu.institution}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-text-muted shrink-0">
                  <Calendar size={12} className="text-accent-cyan" aria-hidden="true" />
                  <span>{edu.period}</span>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
