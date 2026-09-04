import type { Metadata } from 'next';
import NotificationPrompt from "@/components/NotificationPrompt";
import './globals.css';
import ChatWidget from "@/components/ChatWidget";
export const metadata: Metadata = {
  metadataBase: new URL('https://nexoravoice.ukdialer.online'),
  title: 'WhatsApp Filter Pro | Multi-SIM Distributed Workspace & Validator | Nexora Voice',
  description: 'High-speed WhatsApp number filter & validation software powered by Nexora Voice. Multi-SIM auto-pool rotation (up to 50+ WhatsApp logins), international number generator, 99.9% active detection & anti-ban protection.',
  keywords: [
    'WhatsApp Filter Pro',
    'Multi-SIM WhatsApp Filter',
    'WhatsApp Number Validator',
    'Nexora Voice',
    'WhatsApp Number Generator',
    'Bulk WhatsApp Verification',
    'Anti-Ban WhatsApp Filter',
    'Jazz WhatsApp Filter',
    'Pakistan WhatsApp Lead Generator',
    'Auto Dialer Nexora'
  ],
  authors: [{ name: 'Nexora Voice', url: 'https://nexoravoice.ukdialer.online' }],
  creator: 'Nexora Voice',
  publisher: 'Nexora Voice',
  applicationName: 'WhatsApp Filter Pro',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'WhatsApp Filter Pro | Multi-SIM Distributed Validator - Nexora Voice',
    description: 'Filter 100k+ numbers across 50+ WhatsApp accounts simultaneously. Built-in country number generator, active/inactive detection, zero ban risk & instant CSV export.',
    url: 'https://nexoravoice.ukdialer.online',
    siteName: 'Nexora Voice',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'WhatsApp Filter Pro by Nexora Voice',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WhatsApp Filter Pro | Multi-SIM Distributed Workspace',
    description: 'Filter numbers with up to 50+ WhatsApp accounts in parallel. Built-in country series generator and anti-ban shield. Powered by Nexora Voice.',
    images: ['/og-image.svg'],
    creator: '@nexoravoice',
  },
  alternates: {
    canonical: 'https://nexoravoice.ukdialer.online',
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'WhatsApp Filter Pro',
    operatingSystem: 'Windows 10, Windows 11, macOS, Linux',
    applicationCategory: 'BusinessApplication',
    offers: {
      '@type': 'Offer',
      price: '49.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Nexora Voice',
      email: 'info.nexoravoice@gmail.com',
      telephone: '+923064814886',
      url: 'https://nexoravoice.ukdialer.online',
    },
    description:
      'High-speed multi-SIM WhatsApp number validator with automatic pool rotation, country number series generator, and active account export.',
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased selection:bg-emerald-100 selection:text-emerald-900">
       <NotificationPrompt /> 
        <ChatWidget />
        {children}
      </body>
    </html>
  );
}
