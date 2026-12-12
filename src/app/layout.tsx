import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CurrencyProvider } from '@/context/CurrencyContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/ui/WhatsAppFloat';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAF7FF',
};

export const metadata: Metadata = {
  title: 'ROCK AUTOMATIONS — AI Automation, Outreach & Growth Systems',
  description:
    'ROCK AUTOMATIONS builds AI-powered lead discovery, outreach, websites and business automation systems for growing businesses.',
  metadataBase: new URL('https://www.rockautomations.in'),
  openGraph: {
    title: 'ROCK AUTOMATIONS — AUTOMATE • OUTREACH • WEBSITES • GROWTH',
    description:
      'We Find, Message, Build & Grow Your Business Automatically. AI-powered client acquisition, digital presence and business automation systems for growing businesses.',
    url: 'https://www.rockautomations.in',
    siteName: 'ROCK AUTOMATIONS',
    locale: 'en_IN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: 'Abhishek Kumar',
        jobTitle: 'Founder & AI Systems Architect',
        sameAs: ['https://www.linkedin.com/in/the-abhiii'],
        description:
          'Founder of Rock Automations. Specializing in automated outreach, AI systems, websites, and business scaling.',
      },
      {
        '@type': 'Organization',
        name: 'Rock Automations',
        description:
          'We Find, Message, Build & Grow Your Business — Automatically. AI solutions, outreach systems, websites, and verified professional network.',
        currenciesAccepted: 'INR, USD',
      },
    ],
  };

  return (
    <html lang="en" className="h-full overflow-x-clip">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full w-full overflow-x-clip flex flex-col bg-[#FAF7FF] text-slate-700 antialiased selection:bg-violet-500/20 selection:text-violet-900">
        <AuthProvider>
          <CurrencyProvider>
            <Navbar />
            <main className="flex-1 w-full overflow-x-clip">{children}</main>
            <Footer />
            <WhatsAppFloat />
          </CurrencyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
