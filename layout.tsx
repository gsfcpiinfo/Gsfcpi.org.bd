// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter, Space_Grotesk, Playfair_Display } from 'next/font/google'
import { Analytics } from '@/components/analytics'
import { ThemeProvider } from '@/components/theme-provider'
import { SmoothScroll } from '@/components/smooth-scroll'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { JsonLd } from '@/components/json-ld'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://shahinurbabu.com'),
  title: {
    default: 'Shahinur Islam Babu | Full Stack Developer & UI Designer',
    template: '%s | Shahinur Islam Babu'
  },
  description: 'Full Stack Developer, UI Designer, and Creative Developer from Chattogram, Bangladesh. Founder of Babu IT Care. Specializing in Next.js, React, and modern web technologies.',
  keywords: [
    'Full Stack Developer',
    'UI Designer',
    'Frontend Architect',
    'Next.js Developer',
    'React Developer',
    'Creative Developer',
    'Video Editor',
    'Photographer',
    'Web Development',
    'Chattogram',
    'Bangladesh',
    'Babu IT Care'
  ],
  authors: [{ name: 'Shahinur Islam Babu' }],
  creator: 'Shahinur Islam Babu',
  publisher: 'Babu IT Care',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shahinurbabu.com',
    siteName: 'Shahinur Islam Babu',
    title: 'Shahinur Islam Babu | Full Stack Developer & UI Designer',
    description: 'Full Stack Developer, UI Designer, and Creative Developer from Chattogram, Bangladesh. Founder of Babu IT Care.',
    images: [
      {
        url: 'https://i.postimg.cc/j206cTTt/file-00000000f7b87207a79f6c63fd0b149b.png',
        width: 1200,
        height: 630,
        alt: 'Shahinur Islam Babu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shahinur Islam Babu | Full Stack Developer & UI Designer',
    description: 'Full Stack Developer, UI Designer, and Creative Developer from Chattogram, Bangladesh.',
    creator: '@shahinurbabu',
    images: ['https://i.postimg.cc/j206cTTt/file-00000000f7b87207a79f6c63fd0b149b.png'],
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <JsonLd />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
        <link rel="alternate" type="application/rss+xml" title="RSS" href="/feed.xml" />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${playfairDisplay.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <SmoothScroll>
            <Navigation />
            <main className="relative">
              {children}
            </main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}