import type { Metadata } from 'next';
import CapabilitiesClient from './CapabilitiesClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'PP Sheet Die-Cutting & Heat Welding | Polyveda',
  description:
    'See how Polyveda turns part drawings into custom sample boxes, CNC-cut trays, heat-welded seams, and printed twin-wall polypropylene sheets.',
  path: '/capabilities',
});

export default function CapabilitiesPage() {
  return <CapabilitiesClient />;
}
