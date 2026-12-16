import type { Metadata } from 'next';

const envPhone = (process.env.NEXT_PUBLIC_CONTACT_PHONE || '').trim();
const envWhatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, '');
const envStreetAddress = (process.env.NEXT_PUBLIC_OFFICE_ADDRESS || '').trim();

const defaultPhone = '+91 98339 03131';
const resolvedPhone = envPhone || defaultPhone;

export const SITE_CONFIG = {
  brandName: 'Polyveda',
  baseUrl: 'https://polyveda.com',
  email: 'suparshv@polyveda.com',
  phone: resolvedPhone,
  whatsappNumber: envWhatsapp || resolvedPhone.replace(/\D/g, ''),
  city: 'Mumbai, India',
  addressLocality: 'Mumbai',
  addressRegion: 'MH',
  addressCountry: 'IN',
  streetAddress: envStreetAddress,
  ogImage: '/og-image.jpg',
  benchmarks: {
    reuseTrips: '50+ factory trips',
    spaceSaving: 'Up to 75% return space saved',
    costSaving: 'Up to 84% savings over 50 trips',
    temperature: '-20°C to +80°C',
    wallRange: '2mm to 20mm twin-wall PP',
  },
} as const;

export function getWhatsAppHref(message = "Hi Polyveda, I'd like to discuss reusable PP packaging."): string {
  if (SITE_CONFIG.whatsappNumber) {
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }
  return '/contact?intent=trial';
}

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  image = SITE_CONFIG.ogImage,
  type = 'website',
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = normalizedPath === '/' ? SITE_CONFIG.baseUrl : `${SITE_CONFIG.baseUrl}${normalizedPath}`;
  const absoluteImage = image.startsWith('http') ? image : `${SITE_CONFIG.baseUrl}${image}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      locale: 'en_IN',
      type,
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteImage],
    },
  };
}
