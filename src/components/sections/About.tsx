'use client'

import { useInView } from '@/hooks/useInView'
import { personalInfo } from '@/lib/utils'
import { MapPin, Building2, Calendar, Code2, Coffee, Zap } from 'lucide-react'

const facts = [
  { icon: Code2, label: 'Lines of Code', value: '25,000+', color: 'text-accent-green' },
  { icon: Building2, label: 'Company Type', value: 'Product-Based', color: 'text-accent-cyan' },
  { icon: Calendar, label: 'Experience', value: '3.6 Years', color: 'text-accent-purple' },
  { icon: Coffee, label: 'Cups of Coffee', value: '∞', color: 'text-accent-orange' },
]

export default function About() {
  const { ref, isInView } = useInView({ threshold: 0.15 })

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={ref as React.RefObject<HTMLElement>}>
      {/* Subtle glow */}
      <div className="absolute right-0 top-1/2 w-72 h-72 bg-accent-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="font-mono text-sm text-accent-green mb-2">{'// 01. about_me'}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
            Who I <span className="text-accent-green">Am</span>
          </h2>
          <div className="mt-3 h-px w-16 bg-gradient-to-r from-accent-green to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Text */}
          <div className={`transition-all duration-700 delay-100 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            {/* Terminal window */}
            <div className="rounded-lg border border-border-subtle bg-bg-secondary overflow-hidden shadow-2xl shadow-black/40">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border-subtle bg-bg-tertiary">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-accent-green/70" />
                <span className="ml-3 font-mono text-xs text-text-muted">about.json</span>
              </div>
              <div className="p-6 font-mono text-sm">
                <div className="text-text-muted">{'{'}</div>
                <div className="pl-4 space-y-2">
                  <div>
                    <span className="text-accent-cyan">&quot;name&quot;</span>
                    <span className="text-text-secondary">: </span>
                    <span className="text-accent-orange">&quot;{personalInfo.fullName}&quot;</span>
                    <span className="text-text-muted">,</span>
                  </div>
                  <div>
                    <span className="text-accent-cyan">&quot;role&quot;</span>
                    <span className="text-text-secondary">: </span>
                    <span className="text-accent-orange">&quot;Full Stack Developer&quot;</span>
                    <span className="text-text-muted">,</span>
                  </div>
                  <div>
                    <span className="text-accent-cyan">&quot;stack&quot;</span>
                    <span className="text-text-secondary">: </span>
                    <span className="text-accent-orange">&quot;.NET Core + React&quot;</span>
                    <span className="text-text-muted">,</span>
                  </div>
                  <div>
                    <span className="text-accent-cyan">&quot;experience&quot;</span>
                    <span className="text-text-secondary">: </span>
                    <span className="text-accent-green">&quot;3.6 years&quot;</span>
                    <span className="text-text-muted">,</span>
                  </div>
                  <div>
                    <span className="text-accent-cyan">&quot;passion&quot;</span>
                    <span className="text-text-secondary">: </span>
                    <span className="text-accent-orange">&quot;Building scalable systems&quot;</span>
                    <span className="text-text-muted">,</span>
                  </div>
                  <div>
                    <span className="text-accent-cyan">&quot;openTo&quot;</span>
                    <span className="text-text-secondary">: </span>
                    <span className="text-accent-green">true</span>
                  </div>
                </div>
                <div className="text-text-muted">{'}'}</div>
              </div>
            </div>

            {/* Location badge */}
            <div className="mt-4 flex items-center gap-2 font-mono text-sm text-text-secondary">
              <MapPin size={13} className="text-accent-green" />
              <span>Based in <span className="text-text-primary">India</span> · Open to Remote</span>
            </div>
          </div>

          {/* Right: Bio + Facts */}
          <div className={`transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="space-y-4 mb-10">
              <p className="text-text-secondary leading-relaxed text-base">
                I&apos;m a passionate <span className="text-text-primary font-medium">Full Stack Developer</span> with
                3.6 years of hands-on experience building enterprise-grade applications using
                <span className="text-accent-cyan font-mono"> .NET Core</span> and
                <span className="text-accent-blue font-mono"> React</span>.
              </p>
              <p className="text-text-secondary leading-relaxed text-base">
                Currently working at
                <span className="text-text-primary font-medium"> Zenwork,Inc</span>, I focus on building scalable microservice-based systems,
                improving database efficiency, and developing modern, responsive frontend applications that enhance user experience and system performance.
              </p>
              <p className="text-text-secondary leading-relaxed text-base">
                I believe great software is born at the intersection of clean code, thoughtful architecture, and
                deep user empathy. When not coding, I&apos;m exploring new tech, contributing to discussions, and
                levelling up my skills.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={`p-4 rounded-lg border border-border-subtle bg-bg-secondary hover:border-border-default transition-all duration-300 group`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <fact.icon size={16} className={`${fact.color} mb-2 group-hover:scale-110 transition-transform duration-200`} />
                  <p className={`font-mono text-lg font-bold ${fact.color}`}>{fact.value}</p>
                  <p className="font-mono text-xs text-text-muted mt-0.5">{fact.label}</p>
                </div>
              ))}
            </div>

            {/* Current status */}
            <div className="mt-5 flex items-center gap-3 p-3 rounded-lg border border-accent-green/20 bg-accent-green/5">
              <Zap size={14} className="text-accent-green flex-shrink-0" />
              <p className="font-mono text-xs text-text-secondary">
                <span className="text-accent-green font-semibold">Currently:</span>{' '}
                Building awesome products at a fast-paced product company
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
