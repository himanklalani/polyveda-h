import type { Metadata } from 'next';
import QualityClient from './QualityClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'Quality & Batch Testing | Polyveda',
  description:
    'How Polyveda checks sheet thickness, static safety, crush load, and heat-sealed seams before boxes reach your floor.',
  path: '/quality',
});

export default function QualityPage() {
  return <QualityClient />;
}
