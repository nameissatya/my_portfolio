import type { Metadata, Viewport } from 'next'
import '@/styles/globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export const metadata: Metadata = {
  title: 'Venkata Satyanarayana Agravarapu | Full Stack Developer',
  description:
    'Full Stack Developer with 3.6 years of experience building enterprise applications with .NET Core and React. Passionate about clean architecture, performance optimization, and delivering scalable products.',
  keywords: [
    'Venkata Satyanarayana Agravarapu',
    'Full Stack Developer',
    '.NET Core Developer',
    'React Developer',
    'Software Engineer',
    'TypeScript',
    'Next.js',
  ],
  authors: [{ name: 'Venkata Satyanarayana Agravarapu' }],
  creator: 'Venkata Satyanarayana Agravarapu',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Venkata Satyanarayana Agravarapu | Full Stack Developer',
    description: 'Full Stack Developer specializing in .NET Core and React. 3.6 years of building scalable products.',
    siteName: 'VSA Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Venkata Satyanarayana Agravarapu | Full Stack Developer',
    description: 'Full Stack Developer specializing in .NET Core and React.',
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
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Syne:wght@400..800&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg-primary text-text-primary antialiased">{children}</body>
    </html>
  )
}
