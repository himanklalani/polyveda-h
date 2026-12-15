import React from 'react';
import styles from './Legal.module.css';
import { Metadata } from 'next';
import { SITE_CONFIG, buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy | Polyveda',
  description: 'How Polyveda collects, uses, and protects your business enquiry and website usage data.',
  path: '/privacy-policy',
});

export default function PrivacyPolicy() {
  return (
    <div className={styles.legalPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.lastUpdated}>Last Updated: April 2026</p>

        <section className={styles.section}>
          <h2>1. Introduction</h2>
          <p>
            At Polyveda, we respect your privacy. This Privacy Policy explains how we collect, use, and protect information shared with us when you visit our website or submit a product enquiry.
          </p>
        </section>

        <section className={styles.section}>
          <h2>2. Information We Collect</h2>
          <p>
            <strong>Enquiry Details:</strong> We collect your name, company name, work email address, telephone number, and project requirements when you submit our Contact Form or Quick Enquiry widget.
          </p>
          <p>
            <strong>Technical Data:</strong> When you browse this site, our servers record standard request information such as your IP address, browser type, operating system, and access time for security and spam prevention.
          </p>
        </section>

        <section className={styles.section}>
          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your packaging enquiries, sample requests, and quote requests.</li>
            <li>Prepare sizing and cost estimates for your supply chain team.</li>
            <li>Keep our contact forms secure and free of automated abuse.</li>
            <li>Improve website speed and clarity when you opt in to optional analytics.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>4. Sharing of Your Information</h2>
          <p>
            We do not sell, trade, or rent your personal contact details to third parties. Your enquiry details are used strictly by our sales and production teams to fulfill your request or comply with applicable law.
          </p>
        </section>

        <section className={styles.section}>
          <h2>5. Data Security</h2>
          <p>
            We apply technical and organizational safeguards to protect your enquiry data from unauthorized access or disclosure. No online transmission is completely immune to risk, so avoid sending sensitive financial credentials through web enquiry forms.
          </p>
        </section>

        <section className={styles.section}>
          <h2>6. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or want your enquiry details updated or removed, email us at{' '}
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
