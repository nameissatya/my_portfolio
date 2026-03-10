'use client'

import { useState } from 'react'
import { useInView } from '@/hooks/useInView'
import { personalInfo } from '@/lib/utils'
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle, Copy, Check } from 'lucide-react'

export default function Contact() {
  const { ref, isInView } = useInView({ threshold: 0.1 })
  const [copied, setCopied] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, integrate with a form service like Resend, EmailJS, or Formspree
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setFormState({ name: '', email: '', message: '' })
  }

  const contactLinks = [
    {
      icon: Github,
      label: 'GitHub',
      value: '@venkata-agravarapu',
      href: personalInfo.github,
      color: 'text-text-primary',
      hoverColor: 'hover:text-accent-green',
      borderHover: 'hover:border-accent-green/40',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'venkata-agravarapu',
      href: personalInfo.linkedin,
      color: 'text-text-primary',
      hoverColor: 'hover:text-accent-cyan',
      borderHover: 'hover:border-accent-cyan/40',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'India · Remote Friendly',
      href: null,
      color: 'text-text-secondary',
      hoverColor: '',
      borderHover: '',
    },
  ]

  return (
    <section id="contact" className="py-24 bg-bg-secondary/30 relative" ref={ref as React.RefObject<HTMLElement>}>
      <div className="absolute left-1/4 bottom-0 w-96 h-64 bg-accent-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6">
        <div className={`mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="font-mono text-sm text-accent-green mb-2">{'// 06. contact'}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
            Get In <span className="text-accent-green">Touch</span>
          </h2>
          <div className="mt-3 h-px w-16 bg-gradient-to-r from-accent-green to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Info */}
          <div className={`transition-all duration-700 delay-100 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <p className="text-text-secondary leading-relaxed mb-8 text-base">
              I&apos;m always open to interesting conversations, collaborations, and opportunities.
              Whether you have a project in mind, want to discuss tech, or just want to say hi — my inbox is open!
            </p>

            {/* Email highlight */}
            <div className="mb-6 p-4 rounded-lg border border-accent-green/20 bg-accent-green/5 flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-accent-green" />
                <div>
                  <p className="font-mono text-xs text-text-muted">Primary Email</p>
                  <p className="font-mono text-sm text-text-primary">{personalInfo.email}</p>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2 rounded text-text-muted hover:text-accent-green transition-colors duration-200"
                title="Copy email"
              >
                {copied ? <Check size={14} className="text-accent-green" /> : <Copy size={14} />}
              </button>
            </div>

            {/* Social links */}
            <div className="space-y-3">
              {contactLinks.map((link) => (
                <div key={link.label}>
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 p-3 rounded-lg border border-border-subtle bg-bg-secondary ${link.hoverColor} ${link.borderHover} transition-all duration-200 group`}
                    >
                      <link.icon size={14} className="text-text-muted group-hover:scale-110 transition-transform duration-200" />
                      <div>
                        <p className="font-mono text-xs text-text-muted">{link.label}</p>
                        <p className={`font-mono text-sm ${link.color}`}>{link.value}</p>
                      </div>
                      <span className="ml-auto font-mono text-xs text-text-muted group-hover:text-text-secondary transition-colors">↗</span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 p-3 rounded-lg border border-border-subtle bg-bg-secondary">
                      <link.icon size={14} className="text-text-muted" />
                      <div>
                        <p className="font-mono text-xs text-text-muted">{link.label}</p>
                        <p className={`font-mono text-sm ${link.color}`}>{link.value}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className={`transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="rounded-xl border border-border-subtle bg-bg-secondary overflow-hidden">
              {/* Form terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border-subtle bg-bg-tertiary">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-accent-green/70" />
                <span className="ml-3 font-mono text-xs text-text-muted">send_message.sh</span>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block font-mono text-xs text-text-muted mb-1.5">
                    <span className="text-accent-green">{'>'}</span> your_name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-bg-tertiary border border-border-subtle rounded-lg px-3 py-2.5 font-mono text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-green/50 focus:bg-bg-secondary transition-all duration-200"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-text-muted mb-1.5">
                    <span className="text-accent-green">{'>'}</span> your_email
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-bg-tertiary border border-border-subtle rounded-lg px-3 py-2.5 font-mono text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-green/50 focus:bg-bg-secondary transition-all duration-200"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-text-muted mb-1.5">
                    <span className="text-accent-green">{'>'}</span> message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-bg-tertiary border border-border-subtle rounded-lg px-3 py-2.5 font-mono text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-green/50 focus:bg-bg-secondary transition-all duration-200 resize-none"
                    placeholder="Hey Venkata, I'd love to chat about..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-accent-green text-bg-primary font-mono text-sm font-bold rounded-lg hover:bg-accent-green/90 transition-all duration-200 shadow-lg shadow-accent-green/20"
                >
                  {submitted ? (
                    <>
                      <CheckCircle size={14} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send size={13} />
                      Send Message
                    </>
                  )}
                </button>

                <p className="font-mono text-xs text-text-muted text-center">
                  I typically respond within 24-48 hours
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
