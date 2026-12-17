import type { Metadata } from 'next';
import SustainabilityClient from './SustainabilityClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'Reusable & Recyclable PP Packaging | Polyveda',
  description:
    'Replace 50+ single-use cardboard cartons with one recyclable polypropylene box that folds flat on empty return trucks and remakes into new sheets.',
  path: '/sustainability',
});

export default function SustainabilityPage() {
  return <SustainabilityClient />;
}
