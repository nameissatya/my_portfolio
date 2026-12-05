import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['var(--font-mono)', 'JetBrains Mono', 'Consolas', 'monospace'],
        display: ['var(--font-display)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: {
          primary: '#060b18',
          secondary: '#0b1426',
          tertiary: '#111c33',
          card: '#0b1426',
        },
        accent: {
          cyan: '#38bdf8',
          sky: '#7dd3fc',
          blue: '#2563eb',
          indigo: '#818cf8',
          emerald: '#22c55e',
        },
        text: {
          primary: '#f8fafc',
          secondary: '#cbd5e1',
          muted: '#94a3b8',
        },
        border: {
          subtle: 'rgba(148, 163, 184, 0.14)',
          default: 'rgba(148, 163, 184, 0.26)',
          hover: 'rgba(56, 189, 248, 0.45)',
        },
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.05) 1px, transparent 1px)',
        'hero-glow':
          'radial-gradient(ellipse 75% 50% at 50% -10%, rgba(56, 189, 248, 0.18), transparent 70%)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
    },
  },
  plugins: [],
}

export default config
