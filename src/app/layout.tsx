import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import '@/styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#060b18',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://nameissatya.vercel.app'),
  title: 'Venkata Satyanarayana Agravarapu | Full-Stack Software Engineer (SDE I)',
  description:
    'Experienced Full-Stack Developer (4+ years) specializing in C#, ASP.NET Core, React.js, Next.js, TypeScript, and SQL Server. Explore production experience, GitHub projects, and case studies.',
  keywords: [
    'Venkata Satyanarayana Agravarapu',
    'Full Stack Developer',
    'Software Development Engineer I',
    'ASP.NET Core Developer',
    'C# Developer',
    'React Developer',
    'Next.js',
    'TypeScript',
    'SQL Server',
  ],
  authors: [{ name: 'Venkata Satyanarayana Agravarapu', url: 'https://nameissatya.vercel.app' }],
  creator: 'Venkata Satyanarayana Agravarapu',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nameissatya.vercel.app',
    title: 'Venkata Satyanarayana Agravarapu | Full-Stack Software Engineer',
    description:
      '4+ years building scalable web applications with C#, ASP.NET Core, React.js, Next.js, TypeScript, and SQL Server.',
    siteName: 'Venkata Satyanarayana Agravarapu Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Venkata Satyanarayana Agravarapu | Full-Stack Software Engineer',
    description:
      'Experienced Full-Stack Developer (4+ years) · C#, ASP.NET Core, React.js, Next.js, SQL Server.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg-primary text-text-primary antialiased">{children}</body>
    </html>
  )
}
