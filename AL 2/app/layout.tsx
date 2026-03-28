import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair'
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1e3a5f' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
}

export const metadata: Metadata = {
  title: {
    default: 'Study Smart | A/L Technology Past Papers & Marking Schemes Sri Lanka',
    template: '%s | Study Smart'
  },
  description: 'The ultimate hub for A/L Technology students. Download SFT, ET, and ICT past papers and marking schemes from 2016 to 2024 for free. Science for Technology, Engineering Technology, and ICT Sinhala Medium past papers available.',
  keywords: [
    'A/L Technology Past Papers',
    'SFT Sinhala Medium Past Papers',
    'Engineering Technology Past Papers Sri Lanka',
    'A/L ICT Past Papers',
    'Science for Technology Past Papers',
    'A/L past papers Sri Lanka',
    'A/L marking schemes',
    'ET past papers',
    'SFT past papers',
    'ICT past papers 2024',
    'A/L Technology stream',
    'Sri Lanka A/L exam papers',
    'past papers download free',
    'A/L exam preparation'
  ],
  authors: [{ name: 'Study Smart' }],
  creator: 'Study Smart',
  publisher: 'Study Smart',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://studysmart.lk'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://studysmart.lk',
    siteName: 'Study Smart',
    title: 'Study Smart | A/L Technology Past Papers & Marking Schemes',
    description: 'The ultimate hub for A/L Technology students. Download SFT, ET, and ICT past papers and marking schemes from 2016 to 2024 for free.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Study Smart - A/L Past Papers and Marking Schemes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Study Smart | A/L Technology Past Papers Sri Lanka',
    description: 'Download free A/L past papers and marking schemes for Engineering Technology, Science for Technology, and ICT (2016-2024).',
    images: ['/og-image.png'],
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
  verification: {
    // Add your Google Search Console verification code here
    // google: 'your-google-verification-code',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Study Smart',
  description: 'The ultimate hub for A/L Technology students. Download SFT, ET, and ICT past papers and marking schemes from 2016 to 2024 for free.',
  url: 'https://studysmart.lk',
  logo: 'https://studysmart.lk/logo.png',
  sameAs: [],
  areaServed: {
    '@type': 'Country',
    name: 'Sri Lanka'
  },
  educationalCredentialAwarded: 'A/L Technology Stream',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'A/L Past Papers',
    itemListElement: [
      {
        '@type': 'EducationalOccupationalProgram',
        name: 'Engineering Technology',
        description: 'Engineering Technology A/L Past Papers and Marking Schemes'
      },
      {
        '@type': 'EducationalOccupationalProgram',
        name: 'Science for Technology',
        description: 'Science for Technology A/L Past Papers and Marking Schemes'
      },
      {
        '@type': 'EducationalOccupationalProgram',
        name: 'ICT',
        description: 'Information and Communication Technology A/L Past Papers and Marking Schemes'
      }
    ]
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
