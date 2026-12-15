import type { Metadata } from 'next';
import SustainabilityClient from './SustainabilityClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'Sustainability & Zero-Waste Reuse | Polyveda',
  description:
    'Replace 50+ single-use cardboard boxes with one recyclable PP container that folds flat on empty trips and remakes into new sheets.',
  path: '/sustainability',
});

export default function SustainabilityPage() {
  return <SustainabilityClient />;
}
