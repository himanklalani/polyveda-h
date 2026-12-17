import type { Metadata } from 'next';
import ProductsClient from './ProductsClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'PP Corrugated Boxes, Trays & Crates | Polyveda',
  description:
    'Browse reusable PP corrugated boxes, custom slotted trays, foldable crates, floor protection sheets, and printed displays for 50+ factory trips.',
  path: '/products',
});

export default function ProductsPage() {
  return <ProductsClient />;
}
