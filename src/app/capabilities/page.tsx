import type { Metadata } from 'next';
import CapabilitiesClient from './CapabilitiesClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'Manufacturing Process | Die-Cutting & Heat Sealing | Polyveda',
  description:
    'Explore how Polyveda turns custom part drawings into prototypes, CNC die-cut trays, heat-sealed boxes, and branded PP displays.',
  path: '/capabilities',
});

export default function CapabilitiesPage() {
  return <CapabilitiesClient />;
}
