'use client'

import { useEffect, useState } from 'react'
import { useInView } from '@/hooks/useInView'
import { projects, personalInfo, type ProjectItem } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'
import { Github, ExternalLink, BookOpen, X, CheckCircle2, Layers } from 'lucide-react'

type ProjectFilter = 'All' | 'Full Stack' | 'Frontend'

export default function Projects() {
  const { ref, isInView } = useInView({ threshold: 0.05 })
  const [filter, setFilter] = useState<ProjectFilter>('All')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-bg-secondary/40 relative overflow-hidden"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 w-96 max-w-full h-72 bg-accent-cyan/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionHeading
          eyebrow="// 04. featured_projects_&_case_studies"
          title="Featured"
          highlight="Projects"
          subtitle="Real full-stack and frontend repositories from GitHub, including architecture notes and live Vercel deployments."
        />

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(['All', 'Full Stack', 'Frontend'] as const).map((tab) => {
            const active = filter === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-2 rounded-lg font-mono text-xs border transition-colors ${
                  active
                    ? 'bg-accent-cyan/15 border-accent-cyan/50 text-accent-cyan font-semibold'
                    : 'bg-bg-secondary border-border-subtle text-text-secondary hover:text-text-primary'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="group rounded-xl border border-border-subtle bg-bg-secondary overflow-hidden hover:border-border-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="h-1 w-full bg-gradient-to-r from-accent-cyan via-accent-blue to-transparent" />
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan whitespace-nowrap">
                        {project.category}
                      </span>
                      {project.demo && (
                        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-accent-emerald/10 border border-accent-emerald/30 text-accent-emerald whitespace-nowrap">
                          ● Live Demo
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="p-2 rounded-md text-text-secondary hover:text-accent-cyan hover:bg-bg-tertiary transition-colors"
                      >
                        <Github size={16} aria-hidden="true" />
                      </a>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live deployment`}
                          className="p-2 rounded-md text-text-secondary hover:text-accent-cyan hover:bg-bg-tertiary transition-colors"
                        >
                          <ExternalLink size={16} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent-cyan transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs text-accent-sky mt-1 mb-3">{project.tagline}</p>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-border-subtle space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-bg-tertiary text-text-secondary border border-border-subtle"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent-cyan hover:text-accent-sky transition-colors"
                  >
                    <BookOpen size={14} aria-hidden="true" />
                    Read Case Study
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <Github size={13} aria-hidden="true" />
                    Source Code
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-emerald hover:underline"
                    >
                      <ExternalLink size={13} aria-hidden="true" />
                      Visit Live
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-text-primary hover:text-accent-cyan border border-border-default hover:border-accent-cyan/50 bg-bg-secondary px-5 py-2.5 rounded-lg transition-colors"
          >
            <Github size={15} aria-hidden="true" />
            Explore All Repositories on GitHub
          </a>
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-border-hover bg-bg-secondary p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="font-mono text-xs text-accent-cyan uppercase tracking-wider">
                  Project Case Study · {selectedProject.category}
                </p>
                <h3
                  id="case-study-title"
                  className="font-display text-2xl font-bold text-text-primary mt-1"
                >
                  {selectedProject.title}
                </h3>
                <p className="font-mono text-xs text-text-muted mt-1">{selectedProject.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 text-sm text-text-secondary">
              <div>
                <h4 className="font-mono text-xs text-accent-cyan uppercase tracking-wider mb-2">
                  Overview
                </h4>
                <p className="leading-relaxed">{selectedProject.caseStudy.overview}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs text-accent-cyan uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Layers size={13} aria-hidden="true" />
                  Architecture &amp; Implementation
                </h4>
                <ul className="space-y-2">
                  {selectedProject.caseStudy.architecture.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2
                        size={14}
                        className="text-accent-cyan shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs text-accent-cyan uppercase tracking-wider mb-2">
                  Key Highlights
                </h4>
                <ul className="space-y-1.5">
                  {selectedProject.caseStudy.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-accent-emerald">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs text-accent-cyan uppercase tracking-wider mb-2">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-bg-tertiary border border-border-subtle text-text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-border-subtle flex flex-wrap gap-3">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-cyan text-bg-primary font-mono text-xs font-semibold hover:bg-accent-sky transition-colors"
              >
                <Github size={14} aria-hidden="true" />
                View on GitHub
              </a>
              {selectedProject.demo && (
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border-default text-text-primary font-mono text-xs hover:border-accent-cyan transition-colors"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  Open Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
