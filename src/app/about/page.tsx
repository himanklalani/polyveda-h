import type { Metadata } from 'next';
import AboutClient from './AboutClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'About Polyveda | Twin-Wall PP Packaging Manufacturer',
  description:
    'Learn how Polyveda builds waterproof, reusable twin-wall polypropylene boxes, custom trays, and heavy crates made to outlast cardboard.',
  path: '/about',
});

export default function AboutPage() {
  return <AboutClient />;
}
