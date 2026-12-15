import type { Metadata } from 'next';
import AboutClient from './AboutClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'About Polyveda | Fluted PP Packaging Manufacturer',
  description:
    'Learn how Polyveda builds reusable, waterproof fluted plastic boxes, trays, and heavy crates designed to outlast single-use cardboard.',
  path: '/about',
});

export default function AboutPage() {
  return <AboutClient />;
}
