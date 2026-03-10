'use client'

import { useInView } from '@/hooks/useInView'
import { techStack } from '@/lib/utils'

const categories = ['Frontend', 'Backend', 'Database', 'Tools']

export default function TechStack() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="stack" className="py-24 relative" ref={ref as React.RefObject<HTMLElement>}>
      <div className="absolute right-0 top-1/2 w-64 h-64 bg-accent-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className={`mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="font-mono text-sm text-accent-green mb-2">{'// 05. tech_stack'}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
            Technologies I <span className="text-accent-green">Use</span>
          </h2>
          <div className="mt-3 h-px w-16 bg-gradient-to-r from-accent-green to-transparent" />
        </div>

        <div className="space-y-10">
          {categories.map((cat, catIdx) => {
            const catTech = techStack.filter((t) => t.category === cat)

            return (
              <div
                key={cat}
                className={`transition-all duration-700`}
                style={{ transitionDelay: `${catIdx * 100}ms`, opacity: isInView ? 1 : 0, transform: isInView ? 'translateY(0)' : 'translateY(20px)' }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-mono text-xs text-text-muted uppercase tracking-widest">{cat}</span>
                  <div className="flex-1 h-px bg-border-subtle" />
                </div>

                <div className="flex flex-wrap gap-3">
                  {catTech.map((tech, techIdx) => (
                    <div
                      key={tech.name}
                      className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-border-subtle bg-bg-secondary hover:border-border-default transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                      style={{ transitionDelay: `${catIdx * 100 + techIdx * 40}ms` }}
                    >
                      {/* Color dot */}
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0 group-hover:scale-125 transition-transform duration-200"
                        style={{ background: tech.color, boxShadow: `0 0 6px ${tech.color}60` }}
                      />
                      <span className="font-mono text-sm text-text-secondary group-hover:text-text-primary transition-colors duration-200">
                        {tech.name}
                      </span>

                      {/* Hover glow */}
                      <div
                        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{ background: `radial-gradient(ellipse at center, ${tech.color}08, transparent)` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Terminal note */}
        <div className={`mt-12 p-4 rounded-lg border border-border-subtle bg-bg-secondary transition-all duration-700 delay-500 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex items-start gap-3 font-mono text-xs">
            <span className="text-accent-green flex-shrink-0">$</span>
            <div className="text-text-secondary">
              <span className="text-text-muted">Always exploring → </span>
              Keeping up with emerging technologies, contributing to open source, and levelling up every day.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
