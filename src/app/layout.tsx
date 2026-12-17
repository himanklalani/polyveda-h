import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Outfit } from 'next/font/google';
import './globals.css';
import { PreloaderProvider } from '@/context/PreloaderContext';
import { Preloader } from '@/components/layout/Preloader';
import { ClientLayout } from '@/components/layout/ClientLayout';
import { SITE_CONFIG, buildMetadata } from '@/data/siteConfig';

const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  ...buildMetadata({
    title: 'Reusable PP Corrugated Boxes & Trays | Polyveda India',
    description:
      'Reusable twin-wall polypropylene (PP) corrugated boxes, custom trays, heavy crates, and floor sheets built for 50+ factory trips across India.',
    path: '/',
  }),
};

const orgAndSiteJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.baseUrl,
    logo: `${SITE_CONFIG.baseUrl}/PV_Logo_Blue_Color_wo_Name_Transparent_Final.png`,
    image: `${SITE_CONFIG.baseUrl}${SITE_CONFIG.ogImage}`,
    email: SITE_CONFIG.email,
    description:
      'Specialist Indian manufacturer of reusable fluted polypropylene (PP) corrugated boxes, custom trays, crates, and floor sheets.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.addressLocality,
      addressRegion: SITE_CONFIG.addressRegion,
      addressCountry: SITE_CONFIG.addressCountry,
      ...(SITE_CONFIG.streetAddress ? { streetAddress: SITE_CONFIG.streetAddress } : {}),
    },
    ...(SITE_CONFIG.phone
      ? {
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: SITE_CONFIG.phone,
            email: SITE_CONFIG.email,
            contactType: 'sales',
            areaServed: 'IN',
          },
        }
      : {}),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.baseUrl,
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgAndSiteJsonLd) }}
        />
        <PreloaderProvider>
          <Preloader />
          <ClientLayout>{children}</ClientLayout>
        </PreloaderProvider>
      </body>
    </html>
  );
}
