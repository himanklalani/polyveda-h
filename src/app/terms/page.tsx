import React from 'react';
import styles from '../privacy-policy/Legal.module.css';
import { Metadata } from 'next';
import { SITE_CONFIG, buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'Terms & Conditions | Polyveda',
  description: 'Terms and conditions for using the Polyveda website and requesting custom polypropylene packaging.',
  path: '/terms',
});

export default function Terms() {
  return (
    <div className={styles.legalPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>Terms & Conditions</h1>
        <p className={styles.lastUpdated}>Last Updated: April 2026</p>

        <section className={styles.section}>
          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing or using this website, you agree to follow these Terms and Conditions and any applicable local laws. If you do not agree with these terms, please do not use this website.
          </p>
        </section>

        <section className={styles.section}>
          <h2>2. Website Content & Intellectual Property</h2>
          <p>
            All product specifications, CAD illustrations, images, calculators, and written content on this website belong to Polyveda and are provided so your team can evaluate reusable polypropylene packaging for business procurement.
          </p>
          <p>Without written permission from Polyveda, you may not:</p>
          <ul>
            <li>Republish or redistribute website text, product photography, or tools for third-party marketing.</li>
            <li>Copy structural designs or brand assets from this site for commercial resale.</li>
            <li>Interfere with form endpoints, admin routes, or site availability through automated requests.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>3. Estimates & Product Specifications</h2>
          <p>
            Calculator figures and typical trip counts shown on this website are reference benchmarks based on standard multi-trip operations. Final pricing, wall thickness, sheet grade, load capacity, and lead times are confirmed only in a written commercial quotation or sample approval signed by Polyveda.
          </p>
        </section>

        <section className={styles.section}>
          <h2>4. Limitation of Liability</h2>
          <p>
            Website materials are provided as general product information. Polyveda is not liable for indirect losses resulting from website downtime or reliance on preliminary calculator estimates prior to written sample sign-off.
          </p>
        </section>

        <section className={styles.section}>
          <h2>5. Contact Us</h2>
          <p>
            For questions regarding commercial terms or website use, write to{' '}
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
