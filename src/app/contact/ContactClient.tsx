'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Mail, Phone, MapPin } from 'lucide-react';
import { MultiStepForm } from '@/components/ui/MultiStepForm';
import { handlePointerSheen } from '@/lib/pointerSheen';
import { SITE_CONFIG } from '@/data/siteConfig';
import styles from './Contact.module.css';

function ContactFormWithParams() {
  const searchParams = useSearchParams();
  const product = searchParams.get('product') || undefined;
  const intent = searchParams.get('intent') || undefined;

  return (
    <MultiStepForm
      key={`${product || ''}-${intent || ''}`}
      source="ContactPage"
      theme="light"
      initialProduct={product}
      initialIntent={intent}
    />
  );
}

export default function Contact() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.split}>
          <div className={styles.info}>
            <h1>Request a Custom Quote</h1>
            <p>
              Share your box sizes, load weights, or monthly quantities. Our team responds within one business day with sizing advice and sample availability.
            </p>

            <div className={styles.contactDetails}>
              <div className={styles.contactItem} onPointerMove={handlePointerSheen}>
                <span className={styles.contactIconWrap} aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div className={styles.contactText}>
                  <strong>Email</strong>
                  <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                </div>
              </div>

              {SITE_CONFIG.phone && (
                <div className={styles.contactItem} onPointerMove={handlePointerSheen}>
                  <span className={styles.contactIconWrap} aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div className={styles.contactText}>
                    <strong>Phone</strong>
                    <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}>{SITE_CONFIG.phone}</a>
                  </div>
                </div>
              )}

              <div className={styles.contactItem} onPointerMove={handlePointerSheen}>
                <span className={styles.contactIconWrap} aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div className={styles.contactText}>
                  <strong>Dispatch Hub</strong>
                  <span>{SITE_CONFIG.streetAddress || SITE_CONFIG.city}</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.formWrapper} onPointerMove={handlePointerSheen}>
            <Suspense fallback={<MultiStepForm source="ContactPage" theme="light" />}>
              <ContactFormWithParams />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
