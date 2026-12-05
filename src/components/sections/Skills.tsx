'use client'

import { useState } from 'react'
import { useInView } from '@/hooks/useInView'
import { skillCategories } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'

type FilterId = 'all' | 'backend' | 'frontend' | 'database' | 'tooling'

const filters: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'frontend', label: 'Frontend & UI' },
  { id: 'database', label: 'Databases & Caching' },
  { id: 'tooling', label: 'Testing & Workflow' },
]

export default function Skills() {
  const { ref, isInView } = useInView({ threshold: 0.08 })
  const [activeFilter, setActiveFilter] = useState<FilterId>('all')

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeFilter)

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-bg-secondary/40 relative overflow-hidden"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div
        className="absolute left-0 top-1/3 w-72 h-72 bg-accent-blue/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionHeading
          eyebrow="// 02. technical_skills"
          title="Technical"
          highlight="Expertise"
          subtitle="Core technologies used across production full-stack engineering, API design, database development, and project builds."
        />

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-3.5 py-2 rounded-lg font-mono text-xs transition-colors border ${
                  isActive
                    ? 'bg-accent-cyan/15 border-accent-cyan/50 text-accent-cyan font-semibold'
                    : 'bg-bg-secondary border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-default'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        {/* Unified Skill Cards */}
        <div className="grid md:grid-cols-2 gap-5">
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-xl border border-border-subtle bg-bg-secondary p-6 hover:border-border-hover transition-colors"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-text-primary">
                    {cat.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-muted mt-0.5">{cat.description}</p>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-bg-tertiary border border-border-subtle text-accent-cyan shrink-0">
                  {cat.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs sm:text-sm px-3 py-1.5 rounded-lg bg-bg-tertiary border border-border-subtle text-text-secondary hover:text-text-primary hover:border-accent-cyan/40 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
