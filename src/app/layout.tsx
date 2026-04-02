import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import ThemeToggle from '@/components/ThemeToggle'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SnackSter - Bro chakna 30 mins me tera gate pe! | Mohali',
  description: 'Late night chakna, soda & ice delivery in Mohali. Order via WhatsApp for quick delivery between 6PM-12AM. Free delivery above ₹199!',
  keywords: 'chakna delivery, late night snacks, alcohol snacks, Mohali delivery, party snacks, WhatsApp order, quick delivery',
  authors: [{ name: 'SnackSter' }],
  creator: 'SnackSter',
  publisher: 'SnackSter',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://snackster.in'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'SnackSter - Bro chakna 30 mins me tera gate pe!',
    description: 'Late night chakna, soda & ice delivery in Mohali. Order via WhatsApp for quick delivery between 6PM-12AM.',
    url: 'https://snackster.in',
    siteName: 'SnackSter',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SnackSter - Late Night Chakna Delivery',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SnackSter - Bro chakna 30 mins me tera gate pe!',
    description: 'Late night chakna, soda & ice delivery in Mohali. Order via WhatsApp for quick delivery between 6PM-12AM.',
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
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "SnackSter",
              "description": "Late night chakna, soda & ice delivery service in Mohali",
              "url": "https://snackster.in",
              "telephone": "+91-98765-43210",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Mohali",
                "addressRegion": "Punjab",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "30.7046",
                "longitude": "76.7179"
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                  "opens": "18:00",
                  "closes": "00:00"
                }
              ],
              "priceRange": "₹₹",
              "servesCuisine": "Indian Snacks",
              "deliveryArea": "Mohali and surrounding areas",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Snack Combos",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Product",
                      "name": "Party Pack"
                    }
                  },
                  {
                    "@type": "Offer", 
                    "itemOffered": {
                      "@type": "Product",
                      "name": "Chakna Special"
                    }
                  }
                ]
              }
            })
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('snackster-theme') || 'dark';
                document.documentElement.setAttribute('data-theme', theme);
              })();
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        {/* <ThemeToggle /> */}
        {children}
      </body>
    </html>
  )
} 