import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  title: {
    default: 'Dr. Shaik\'s Dental Clinic & Implant Center | Premium Dental Care Chennai',
    template: '%s | Dr. Shaik\'s Dental',
  },
  description: 'Premium dental treatments with trusted specialists and modern painless procedures in Chennai. Dental Implants, Root Canal, Smile Design & more.',
  keywords: [
    'Best Dental Clinic in Chennai',
    'Dental Implants Chennai',
    'Root Canal Treatment Chennai',
    'Cosmetic Dentistry Chennai',
    'Teeth Whitening Chennai',
    'Braces Chennai',
    'Dentist Anna Nagar',
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Dr. Shaik\'s Dental Clinic & Implant Center',
    title: 'Dr. Shaik\'s Dental Clinic & Implant Center | Premium Dental Care Chennai',
    description: 'Premium dental treatments with trusted specialists and modern painless procedures in Chennai.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  )
}
