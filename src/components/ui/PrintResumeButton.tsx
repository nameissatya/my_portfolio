'use client'

import { Printer } from 'lucide-react'

export default function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-cyan text-bg-primary font-mono text-xs font-semibold hover:bg-accent-sky transition-colors"
    >
      <Printer size={14} aria-hidden="true" />
      Print / Save as PDF
    </button>
  )
}
