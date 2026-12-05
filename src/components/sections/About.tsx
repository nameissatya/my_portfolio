'use client'

import { useInView } from '@/hooks/useInView'
import { personalInfo } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'
import { MapPin, Building2, Calendar, GraduationCap, Layers } from 'lucide-react'

const highlights = [
  { icon: Calendar, label: 'Experience', value: '4+ Years' },
  { icon: Building2, label: 'Current Company', value: 'Zenwork, Inc' },
  { icon: Layers, label: 'Primary Stack', value: '.NET + React' },
  { icon: GraduationCap, label: 'Education', value: 'B.Sc. CS' },
]

export default function About() {
  const { ref, isInView } = useInView({ threshold: 0.08 })

  return (
    <section
      id="about"
      className="py-20 sm:py-24 relative overflow-hidden"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 bg-accent-cyan/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionHeading eyebrow="// 01. about_me" title="About" highlight="Me" />

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Code Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border-subtle bg-bg-secondary overflow-hidden shadow-xl shadow-black/30">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border-subtle bg-bg-tertiary">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
                <span className="ml-2 font-mono text-xs text-text-muted">engineer.json</span>
              </div>
              <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm overflow-x-auto">
                <div className="text-text-muted">{'{'}</div>
                <div className="pl-4 space-y-2">
                  <div>
                    <span className="text-accent-cyan">&quot;name&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-text-primary">&quot;{personalInfo.fullName}&quot;</span>
                    <span className="text-text-muted">,</span>
                  </div>
                  <div>
                    <span className="text-accent-cyan">&quot;role&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-accent-sky">&quot;{personalInfo.role}&quot;</span>
                    <span className="text-text-muted">,</span>
                  </div>
                  <div>
                    <span className="text-accent-cyan">&quot;company&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-text-primary">&quot;{personalInfo.company}&quot;</span>
                    <span className="text-text-muted">,</span>
                  </div>
                  <div>
                    <span className="text-accent-cyan">&quot;experience&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-accent-emerald">&quot;{personalInfo.experience}&quot;</span>
                    <span className="text-text-muted">,</span>
                  </div>
                  <div>
                    <span className="text-accent-cyan">&quot;backend&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-text-secondary">
                      [&quot;C#&quot;, &quot;ASP.NET Core&quot;, &quot;SQL Server&quot;]
                    </span>
                    <span className="text-text-muted">,</span>
                  </div>
                  <div>
                    <span className="text-accent-cyan">&quot;frontend&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-text-secondary">
                      [&quot;React.js&quot;, &quot;Next.js&quot;, &quot;TypeScript&quot;]
                    </span>
                    <span className="text-text-muted">,</span>
                  </div>
                  <div>
                    <span className="text-accent-cyan">&quot;openToOpportunities&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-accent-emerald">true</span>
                  </div>
                </div>
                <div className="text-text-muted">{'}'}</div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 font-mono text-xs sm:text-sm text-text-secondary">
              <MapPin size={14} className="text-accent-cyan shrink-0" aria-hidden="true" />
              <span>{personalInfo.location} · Open to Full-Stack Roles</span>
            </div>
          </div>

          {/* Narrative + Grounded Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              {personalInfo.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-text-secondary leading-relaxed text-base">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl border border-border-subtle bg-bg-secondary hover:border-border-hover transition-colors"
                >
                  <item.icon size={16} className="text-accent-cyan mb-2" aria-hidden="true" />
                  <p className="font-display text-base sm:text-lg font-bold text-text-primary">
                    {item.value}
                  </p>
                  <p className="font-mono text-xs text-text-muted mt-0.5">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
