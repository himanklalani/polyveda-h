import type { Metadata } from 'next';
import IndustriesClient from './IndustriesClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'Reusable PP Packaging by Industry | Polyveda',
  description:
    'See how reusable polypropylene boxes, custom trays, and floor sheets serve automotive, electronics, healthcare, building, and warehouse logistics.',
  path: '/industries',
});

export default function IndustriesPage() {
  return <IndustriesClient />;
}
