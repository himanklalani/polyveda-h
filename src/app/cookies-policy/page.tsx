import React from 'react';
import styles from '../privacy-policy/Legal.module.css';
import { Metadata } from 'next';
import { SITE_CONFIG, buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'Cookies Policy | Polyveda',
  description: 'How Polyveda uses essential cookies and browser storage on this website.',
  path: '/cookies-policy',
});

export default function CookiesPolicy() {
  return (
    <div className={styles.legalPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>Cookies Policy</h1>
        <p className={styles.lastUpdated}>Last Updated: April 2026</p>

        <section className={styles.section}>
          <h2>1. What Are Cookies?</h2>
          <p>
            Cookies and local storage entries are small pieces of data saved by your browser when you visit a website. They help the site remember your settings and keep sessions working properly.
          </p>
        </section>

        <section className={styles.section}>
          <h2>2. How We Use Cookies</h2>
          <p>Polyveda uses three categories of browser storage:</p>
          <ul>
            <li><strong>Essential Storage:</strong> Required for core site navigation, form submission protection, and remembering whether you dismissed the initial loading screen during your visit.</li>
            <li><strong>Preferences:</strong> Remembers your cookie consent choice so the banner does not keep reappearing on every page.</li>
            <li><strong>Optional Analytics:</strong> Helps us understand which product pages are helpful. Optional analytics remain turned off unless you choose to enable them.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>3. Managing Cookies</h2>
          <p>
            You can choose Essential Only or Customize Preferences inside our Cookie Banner, or clear cookies at any time through your browser settings. Questions can be sent to{' '}
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
