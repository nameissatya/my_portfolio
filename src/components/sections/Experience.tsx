'use client'

import { useInView } from '@/hooks/useInView'
import { experience } from '@/lib/utils'
import { MapPin, Calendar, Briefcase, CheckCircle2, Building } from 'lucide-react'

export default function Experience() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="experience" className="py-24 relative" ref={ref as React.RefObject<HTMLElement>}>
      <div className="absolute right-0 bottom-0 w-72 h-72 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        <div className={`mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="font-mono text-sm text-accent-green mb-2">{'// 03. experience'}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
            Work <span className="text-accent-green">History</span>
          </h2>
          <div className="mt-3 h-px w-16 bg-gradient-to-r from-accent-green to-transparent" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent-green/50 via-accent-green/20 to-transparent hidden md:block" />

          {experience.map((exp, i) => (
            <div
              key={i}
              className={`relative transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Timeline dot */}
              <div className="absolute left-6 top-8 w-5 h-5 rounded-full border-2 border-accent-green bg-bg-primary hidden md:flex items-center justify-center z-10">
                <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
              </div>

              <div className="md:ml-20">
                <div className="rounded-xl border border-border-subtle bg-bg-secondary overflow-hidden hover:border-accent-green/30 transition-all duration-300 group">
                  {/* Header */}
                  <div className="p-6 border-b border-border-subtle">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Building size={14} className="text-accent-green" />
                          <span className="font-mono text-xs text-accent-green uppercase tracking-wider">
                            {exp.type}
                          </span>
                          <span className="font-mono text-xs px-2 py-0.5 rounded-full border border-accent-green/30 text-accent-green bg-accent-green/5">
                            Current
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent-green transition-colors duration-200">
                          {exp.role}
                        </h3>
                        <p className="font-mono text-sm text-accent-cyan mt-1">{exp.company}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-1.5 font-mono text-xs text-text-secondary">
                          <Calendar size={11} className="text-accent-green" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-xs text-text-muted">
                          <MapPin size={11} />
                          <span>{exp.location}</span>
                        </div>
                        <span className="font-mono text-xs px-2 py-0.5 bg-accent-purple/10 text-accent-purple rounded border border-accent-purple/20">
                          {exp.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <p className="text-text-secondary text-sm leading-relaxed mb-5">{exp.description}</p>

                    {/* Achievements */}
                    <div className="mb-5">
                      <p className="font-mono text-xs text-text-muted mb-3">
                        <span className="text-accent-green">{'>'}</span> Key Achievements
                      </p>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-sm text-text-secondary">
                            <CheckCircle2 size={13} className="text-accent-green flex-shrink-0 mt-0.5" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-xs px-2.5 py-1 rounded border border-border-subtle text-text-secondary hover:border-accent-cyan/40 hover:text-accent-cyan transition-colors duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Education placeholder */}
          <div
            className={`relative mt-8 transition-all duration-700 delay-300 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <div className="absolute left-6 top-6 w-5 h-5 rounded-full border-2 border-border-default bg-bg-primary hidden md:flex items-center justify-center z-10">
              <div className="w-2 h-2 rounded-full bg-text-muted" />
            </div>
            <div className="md:ml-20">
              <div className="rounded-xl border border-border-subtle bg-bg-secondary/50 p-5 flex items-center gap-4">
                <Briefcase size={16} className="text-text-muted flex-shrink-0" />
                <div>
                  <p className="font-mono text-sm text-text-secondary">Computer Science / Engineering Degree</p>
                  <p className="font-mono text-xs text-text-muted mt-0.5">Foundation for software engineering excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
