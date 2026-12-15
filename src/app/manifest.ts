import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/data/siteConfig';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.brandName,
    short_name: SITE_CONFIG.brandName,
    description: 'Reusable fluted PP boxes, trays, heavy crates, and floor sheets for factory and transit routes.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#0057E7',
    icons: [
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
