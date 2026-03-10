'use client'

import { useInView } from '@/hooks/useInView'
import { skills } from '@/lib/utils'

const categories = [
  { key: 'frontend' as const, label: 'Frontend', color: 'accent-blue', hex: '#4a9eff' },
  { key: 'backend' as const, label: 'Backend', color: 'accent-purple', hex: '#bc8cff' },
  { key: 'database' as const, label: 'Database', color: 'accent-orange', hex: '#ff9a3c' },
  { key: 'tools' as const, label: 'Tools', color: 'accent-cyan', hex: '#58e6d9' },
]

function SkillBar({ name, level, color, hex, isInView, delay }: {
  name: string
  level: number
  color: string
  hex: string
  isInView: boolean
  delay: number
}) {
  return (
    <div
      className={`transition-all duration-500`}
      style={{ transitionDelay: `${delay}ms`, opacity: isInView ? 1 : 0, transform: isInView ? 'translateX(0)' : 'translateX(-20px)' }}
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-mono text-sm text-text-primary">{name}</span>
        <span className="font-mono text-xs" style={{ color: hex }}>{level}%</span>
      </div>
      <div className="h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: isInView ? `${level}%` : '0%',
            background: `linear-gradient(90deg, ${hex}80, ${hex})`,
            transitionDelay: `${delay + 200}ms`,
            boxShadow: isInView ? `0 0 8px ${hex}40` : 'none',
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="skills" className="py-24 bg-bg-secondary/30 relative" ref={ref as React.RefObject<HTMLElement>}>
      <div className="absolute left-0 top-1/3 w-64 h-64 bg-accent-purple/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className={`mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="font-mono text-sm text-accent-green mb-2">{'// 02. skills'}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
            Technical <span className="text-accent-green">Expertise</span>
          </h2>
          <div className="mt-3 h-px w-16 bg-gradient-to-r from-accent-green to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((cat, catIndex) => {
            const catSkills = skills[cat.key]
            return (
              <div
                key={cat.key}
                className={`rounded-xl border border-border-subtle bg-bg-secondary p-6 transition-all duration-700`}
                style={{ transitionDelay: `${catIndex * 100}ms`, opacity: isInView ? 1 : 0, transform: isInView ? 'translateY(0)' : 'translateY(20px)' }}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-5 rounded-full" style={{ background: cat.hex }} />
                  <span className="font-mono text-sm font-bold" style={{ color: cat.hex }}>{cat.label}</span>
                  <span className="ml-auto font-mono text-xs text-text-muted">{catSkills.length} skills</span>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {catSkills.map((skill, i) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color={cat.color}
                      hex={cat.hex}
                      isInView={isInView}
                      delay={catIndex * 100 + i * 80}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Overall proficiency note */}
        <div className={`mt-8 text-center transition-all duration-700 delay-500 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
          <p className="font-mono text-xs text-text-muted">
            <span className="text-accent-green">$ </span>
            Proficiency levels based on production experience · Always learning new technologies
          </p>
        </div>
      </div>
    </section>
  )
}
