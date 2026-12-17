import type { Metadata } from 'next';
import QualityClient from './QualityClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'PP Box Strength & Batch Testing | Polyveda',
  description:
    'How Polyveda tests sheet thickness, static-safe trays, stacking weight, and heat-welded seams before boxes ship to your factory floor.',
  path: '/quality',
});

export default function QualityPage() {
  return <QualityClient />;
}
