'use client'

import { useInView } from '@/hooks/useInView'
import { projects } from '@/lib/utils'
import { Github, ExternalLink, Star, Zap } from 'lucide-react'

const typeColors: Record<string, string> = {
  'Full Stack': '#39d353',
  'Backend': '#bc8cff',
  'Frontend': '#4a9eff',
  'DevOps / Fullstack': '#58e6d9',
}

const statusColors: Record<string, { text: string; bg: string; border: string }> = {
  'Production': { text: '#39d353', bg: 'rgba(57,211,83,0.08)', border: 'rgba(57,211,83,0.25)' },
  'Open Source': { text: '#58e6d9', bg: 'rgba(88,230,217,0.08)', border: 'rgba(88,230,217,0.25)' },
}

export default function Projects() {
  const { ref, isInView } = useInView({ threshold: 0.05 })

  return (
    <section id="projects" className="py-24 bg-bg-secondary/30 relative" ref={ref as React.RefObject<HTMLElement>}>
      <div className="absolute left-1/2 top-0 w-96 h-96 bg-accent-green/3 rounded-full blur-3xl pointer-events-none -translate-x-1/2" />

      <div className="max-w-6xl mx-auto px-6">
        <div className={`mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="font-mono text-sm text-accent-green mb-2">{'// 04. projects'}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
            Featured <span className="text-accent-green">Projects</span>
          </h2>
          <div className="mt-3 h-px w-16 bg-gradient-to-r from-accent-green to-transparent" />
          <p className="mt-4 text-text-secondary text-sm max-w-lg">
            A selection of projects I&apos;ve built — from enterprise backends to open-source libraries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => {
            const typeColor = typeColors[project.type] || '#8b949e'
            const status = statusColors[project.status]

            return (
              <div
                key={project.title}
                className={`group rounded-xl border border-border-subtle bg-bg-secondary overflow-hidden hover:border-border-hover/50 transition-all duration-500 hover:shadow-xl hover:shadow-black/30 hover:-translate-y-1`}
                style={{
                  transitionDelay: `${i * 80}ms`,
                  opacity: isInView ? 1 : 0,
                  transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                }}
              >
                {/* Top accent bar */}
                <div className="h-0.5 w-full" style={{ background: `linear-gradient(90deg, ${typeColor}, transparent)` }} />

                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className="font-mono text-xs px-2 py-0.5 rounded-full border"
                          style={{ color: typeColor, background: `${typeColor}10`, borderColor: `${typeColor}30` }}
                        >
                          {project.type}
                        </span>
                        {status && (
                          <span
                            className="font-mono text-xs px-2 py-0.5 rounded-full border"
                            style={{ color: status.text, background: status.bg, borderColor: status.border }}
                          >
                            ● {project.status}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-bold text-text-primary group-hover:text-accent-green transition-colors duration-200">
                        {project.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                      <a
                        href={project.github}
                        className="p-1.5 text-text-muted hover:text-text-primary transition-colors duration-200"
                        aria-label="GitHub"
                      >
                        <Github size={14} />
                      </a>
                      <a
                        href={project.demo}
                        className="p-1.5 text-text-muted hover:text-accent-green transition-colors duration-200"
                        aria-label="Demo"
                      >
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">{project.description}</p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.highlights.map((h) => (
                      <span key={h} className="flex items-center gap-1 font-mono text-xs text-text-secondary">
                        <Zap size={9} className="text-accent-green" />
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border-subtle">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2 py-0.5 rounded bg-bg-tertiary text-text-muted border border-border-subtle hover:text-text-secondary transition-colors duration-150"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* More on GitHub */}
        <div className={`mt-10 text-center transition-all duration-700 delay-500 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
          <a
            href="https://github.com/nameissatya"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-text-secondary hover:text-accent-green border border-border-subtle hover:border-accent-green/40 px-5 py-2.5 rounded-lg transition-all duration-200"
          >
            <Github size={14} />
            View all projects on GitHub
            <Star size={12} className="text-accent-orange" />
          </a>
        </div>
      </div>
    </section>
  )
}
