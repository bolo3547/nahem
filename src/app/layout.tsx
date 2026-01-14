import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { WhatsAppButton } from '@/components/ui'
import { AdminProvider } from '@/context/AdminContext'
import { ThemeProvider } from '@/context/ThemeContext'
import LiveChatWidget from '@/components/chat/LiveChatWidget'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: {
    default: 'Nahem Academy | Quality & Excellence in Education',
    template: '%s | Nahem Academy',
  },
  description:
    'Nahem Academy is a private school in Kasalu, Nangoma - Mumbwa District, Zambia. Offering Early Childhood Education (ECE), Primary, and Secondary education with a focus on quality and excellence.',
  keywords: [
    'Nahem Academy',
    'private school Zambia',
    'Mumbwa school',
    'Nangoma school',
    'Kasalu school',
    'ECE Zambia',
    'primary school Zambia',
    'secondary school Zambia',
    'quality education Zambia',
  ],
  authors: [{ name: 'Nahem Academy' }],
  creator: 'Nahem Academy',
  openGraph: {
    type: 'website',
    locale: 'en_ZM',
    url: 'https://nahemacademy.com',
    siteName: 'Nahem Academy',
    title: 'Nahem Academy | Quality & Excellence in Education',
    description:
      'A private school in Kasalu, Nangoma - Mumbwa District, Zambia offering ECE, Primary, and Secondary education.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Nahem Academy - Quality & Excellence in Education',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nahem Academy | Quality & Excellence in Education',
    description:
      'A private school in Kasalu, Nangoma - Mumbwa District, Zambia offering ECE, Primary, and Secondary education.',
    images: ['/og-image.jpg'],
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
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans min-h-screen flex flex-col">
        <ThemeProvider>
          <AdminProvider>
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
            <WhatsAppButton />
            <LiveChatWidget />
          </AdminProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
