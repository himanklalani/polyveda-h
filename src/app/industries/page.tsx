import type { Metadata } from 'next';
import IndustriesClient from './IndustriesClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'Industries Served | Reusable PP Boxes & Trays | Polyveda',
  description:
    'See how Polyveda reusable plastic boxes, custom trays, and protection sheets serve automotive, electronics, healthcare, building, and warehouse teams.',
  path: '/industries',
});

export default function IndustriesPage() {
  return <IndustriesClient />;
}
