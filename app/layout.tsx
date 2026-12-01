import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://iptv-usa-online.com'),
  title: {
    default: 'IPTV USA Online | 57,000+ Channels in 4K',
    template: '%s | IPTV USA Online',
  },
  description:
    'Order IPTV online in the USA: 57,000+ live channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO, Showtime, Starz. Free 24-hour trial.',
  keywords: ['iptv usa', 'iptv online usa', 'iptv 4k 8k usa', 'iptv free trial', 'nfl iptv', 'ufc ppv iptv', 'premium iptv'],
  alternates: {
    canonical: 'https://iptv-usa-online.com/',
    languages: { en: 'https://iptv-usa-online.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://iptv-usa-online.com/',
    siteName: 'IPTV USA Online',
    title: 'IPTV USA Online | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League. Free 24-hour trial.',
    images: [{ url: '/hero-usa-online.jpg', width: 1600, height: 900, alt: 'Watch premium IPTV online in 4K at home in the USA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IPTV USA Online | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. Free 24-hour trial.',
    images: ['/hero-usa-online.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-iptv-usa-online.svg', type: 'image/svg+xml' }], apple: '/logo-iptv-usa-online.svg' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
