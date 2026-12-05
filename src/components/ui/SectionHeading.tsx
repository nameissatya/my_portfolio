interface SectionHeadingProps {
  eyebrow: string
  title: string
  highlight: string
  subtitle?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <p className="font-mono text-xs sm:text-sm text-accent-cyan tracking-wide mb-2">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
        {title} <span className="text-accent-cyan">{highlight}</span>
      </h2>
      <div className="mt-3 h-0.5 w-14 rounded-full bg-gradient-to-r from-accent-cyan to-accent-blue" />
      {subtitle && (
        <p className="mt-4 text-text-secondary text-sm sm:text-base max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
