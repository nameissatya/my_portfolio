'use client'

import { useEffect, useState, useRef } from 'react'
import { personalInfo } from '@/lib/utils'
import { Github, Linkedin, Mail, ArrowDown, ChevronRight } from 'lucide-react'

const roles = [
  'Full Stack Developer',
  '.NET Core Engineer',
  'React Developer',
  'Problem Solver',
]

function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const chars = '01アイウエオカキクケコサシスセソ</>{}[]()=+-.:'
    const fontSize = 13
    const cols = Math.floor(canvas.width / fontSize)
    const drops: number[] = Array(cols).fill(1)

    const draw = () => {
      ctx.fillStyle = 'rgba(8, 12, 16, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'rgba(57, 211, 83, 0.15)'
      ctx.font = `${fontSize}px JetBrains Mono, monospace`

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(char, i * fontSize, drops[i] * fontSize)
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }
    }

    const interval = setInterval(draw, 50)
    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 opacity-30 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let charIdx = 0
    let timeout: NodeJS.Timeout

    if (isTyping) {
      const interval = setInterval(() => {
        if (charIdx < currentRole.length) {
          setDisplayed(currentRole.slice(0, charIdx + 1))
          charIdx++
        } else {
          clearInterval(interval)
          timeout = setTimeout(() => setIsTyping(false), 1800)
        }
      }, 70)
      return () => { clearInterval(interval); clearTimeout(timeout) }
    } else {
      let deleteIdx = currentRole.length
      const interval = setInterval(() => {
        if (deleteIdx > 0) {
          setDisplayed(currentRole.slice(0, deleteIdx - 1))
          deleteIdx--
        } else {
          clearInterval(interval)
          setRoleIndex((i) => (i + 1) % roles.length)
          setIsTyping(true)
        }
      }, 40)
      return () => clearInterval(interval)
    }
  }, [roleIndex, isTyping])

  useEffect(() => {
    const interval = setInterval(() => setShowCursor((c) => !c), 530)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Matrix background */}
      <MatrixRain />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent-green/5 blur-3xl pointer-events-none" />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Terminal badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-green/30 bg-accent-green/5 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
          <span className="font-mono text-xs text-accent-green">
            Available for opportunities · {personalInfo.location}
          </span>
        </div>

        {/* Name */}
        <div className="mb-4 animate-slide-up" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight">
            <span className="text-text-primary">Hi, I&apos;m </span>
            <span className="text-accent-green glow-text">Venkata</span>
          </h1>
          <p className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-text-secondary mt-1">
            Satyanarayana Agravarapu
          </p>
        </div>

        {/* Typewriter role */}
        <div className="mb-6 h-10 flex items-center justify-center animate-slide-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          <span className="font-mono text-lg sm:text-xl text-text-secondary mr-2">$</span>
          <span className="font-mono text-lg sm:text-xl text-accent-cyan">
            {displayed}
          </span>
          <span
            className="font-mono text-lg sm:text-xl text-accent-green ml-0.5 transition-opacity"
            style={{ opacity: showCursor ? 1 : 0 }}
          >
            _
          </span>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-8 animate-slide-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
          {[
            { label: 'Experience', value: '3.6 Yrs' },
            { label: 'Stack', value: '.NET + React' },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-2 font-mono text-sm">
              <span className="text-accent-green">{'>'}</span>
              <span className="text-text-muted">{stat.label}:</span>
              <span className="text-text-primary font-semibold">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Bio */}
        <p className="max-w-2xl mx-auto text-text-secondary text-base sm:text-lg leading-relaxed mb-10 animate-slide-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
          {personalInfo.bio}
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '0.5s', animationFillMode: 'both' }}>
          <a
            href="#projects"
            onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="group flex items-center gap-2 px-6 py-3 bg-accent-green text-bg-primary font-mono text-sm font-bold rounded hover:bg-accent-green/90 transition-all duration-200 shadow-lg shadow-accent-green/20"
          >
            View My Work
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="flex items-center gap-2 px-6 py-3 border border-border-default text-text-primary font-mono text-sm rounded hover:border-accent-green/50 hover:bg-accent-green/5 transition-all duration-200"
          >
            Get In Touch
          </a>

          {/* Social Icons */}
          <div className="flex items-center gap-2 ml-2">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
              className="p-2.5 border border-border-subtle rounded text-text-secondary hover:text-accent-green hover:border-accent-green/50 transition-all duration-200">
              <Github size={16} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
              className="p-2.5 border border-border-subtle rounded text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/50 transition-all duration-200">
              <Linkedin size={16} />
            </a>
            <a href={`mailto:${personalInfo.email}`}
              className="p-2.5 border border-border-subtle rounded text-text-secondary hover:text-accent-orange hover:border-accent-orange/50 transition-all duration-200">
              <Mail size={16} />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="font-mono text-xs text-text-muted">scroll to explore</span>
          <ArrowDown size={14} className="text-text-muted" />
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent pointer-events-none" />
    </section>
  )
}
