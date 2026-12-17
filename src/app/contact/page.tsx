import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'Request a PP Packaging Quote or Sample | Polyveda',
  description:
    'Share your box size, part weight, and monthly quantity to request a custom trial box or pricing quote from Polyveda.',
  path: '/contact',
});

export default function ContactPage() {
  return <ContactClient />;
}
