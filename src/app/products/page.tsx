import type { Metadata } from 'next';
import ProductsClient from './ProductsClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'PP Boxes, Custom Trays & Protection Sheets | Polyveda',
  description:
    'Browse our full lineup of reusable fluted PP packaging: boxes, custom-cut trays, heavy trunks, floor sheets, and display stands.',
  path: '/products',
});

export default function ProductsPage() {
  return <ProductsClient />;
}
