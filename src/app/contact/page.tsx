import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'Contact & Order a Trial Box | Polyveda',
  description:
    'Tell Polyveda what you ship and request a sample box, custom tray size, or 50-trip cost estimate.',
  path: '/contact',
});

export default function ContactPage() {
  return <ContactClient />;
}
