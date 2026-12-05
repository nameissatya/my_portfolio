'use client'

import { useState } from 'react'
import { useInView } from '@/hooks/useInView'
import { personalInfo } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react'

export default function Contact() {
  const { ref, isInView } = useInView({ threshold: 0.08 })
  const [copied, setCopied] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'mailto' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    setFeedback('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      })
      const data = await res.json()

      if (res.ok && data.delivered) {
        setStatus('sent')
        setFeedback('Thanks! Your message has been sent.')
        setFormState({ name: '', email: '', message: '' })
        return
      }

      if (res.ok && data.fallback === 'mailto') {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`)
        const body = encodeURIComponent(
          `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
        )
        window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
        setStatus('mailto')
        setFeedback(
          `Opening your email client to send directly to ${personalInfo.email}.`
        )
        return
      }

      setStatus('error')
      setFeedback(data.error || 'Could not send message. Please email directly.')
    } catch {
      setStatus('error')
      setFeedback(`Network error. Please reach out at ${personalInfo.email}.`)
    }
  }

  const contactLinks = [
    {
      icon: Github,
      label: 'GitHub',
      value: personalInfo.githubHandle,
      href: personalInfo.github,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: personalInfo.linkedinHandle,
      href: personalInfo.linkedin,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: `${personalInfo.location} · Open to Remote`,
      href: null,
    },
  ]

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-bg-secondary/40 relative overflow-hidden"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div
        className="absolute left-1/4 bottom-0 w-72 h-64 bg-accent-cyan/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div
        className={`max-w-5xl mx-auto px-4 sm:px-6 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionHeading
          eyebrow="// 06. contact"
          title="Get In"
          highlight="Touch"
          subtitle="Open to Full-Stack Developer, .NET Full-Stack, React, and Software Engineer opportunities."
        />

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Contact Details */}
          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-accent-cyan/30 bg-accent-cyan/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Mail size={17} className="text-accent-cyan shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-mono text-xs text-text-muted">Primary Email</p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="font-mono text-sm text-text-primary hover:text-accent-cyan transition-colors truncate block"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-lg border border-border-subtle bg-bg-secondary text-text-secondary hover:text-accent-cyan transition-colors shrink-0"
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} className="text-accent-emerald" /> : <Copy size={15} />}
              </button>
            </div>

            {contactLinks.map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border border-border-subtle bg-bg-secondary hover:border-border-hover transition-colors group"
                >
                  <item.icon
                    size={16}
                    className="text-text-muted group-hover:text-accent-cyan transition-colors shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-text-muted">{item.label}</p>
                    <p className="font-mono text-sm text-text-primary truncate">{item.value}</p>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="ml-auto text-text-muted group-hover:text-accent-cyan transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div
                  key={item.label}
                  className="flex items-center gap-3 p-4 rounded-xl border border-border-subtle bg-bg-secondary"
                >
                  <item.icon size={16} className="text-text-muted shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs text-text-muted">{item.label}</p>
                    <p className="font-mono text-sm text-text-secondary">{item.value}</p>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Contact Form */}
          <div className="rounded-xl border border-border-subtle bg-bg-secondary overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border-subtle bg-bg-tertiary">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" aria-hidden="true" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
              <span className="ml-2 font-mono text-xs text-text-muted">send_message.ts</span>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs text-text-secondary mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full bg-bg-tertiary border border-border-subtle rounded-lg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
                  placeholder="Jane Doe"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs text-text-secondary mb-1.5"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full bg-bg-tertiary border border-border-subtle rounded-lg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
                  placeholder="jane@company.com"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-text-secondary mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-bg-tertiary border border-border-subtle rounded-lg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-cyan transition-colors resize-none"
                  placeholder="Hi Venkata, let's connect about a Full-Stack role..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full inline-flex items-center justify-center gap-2 py-3 bg-accent-cyan text-bg-primary font-mono text-sm font-semibold rounded-lg hover:bg-accent-sky disabled:opacity-60 transition-colors"
              >
                {status === 'sent' ? (
                  <>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Message Sent
                  </>
                ) : (
                  <>
                    <Send size={14} aria-hidden="true" />
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </>
                )}
              </button>

              {feedback && (
                <p
                  role="status"
                  className={`font-mono text-xs text-center ${
                    status === 'error' ? 'text-rose-400' : 'text-accent-sky'
                  }`}
                >
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
