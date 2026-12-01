'use client';

import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { MultiStepForm } from '@/components/ui/MultiStepForm';
import { handlePointerSheen } from '@/lib/pointerSheen';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.split}>
          <div className={styles.info}>
            <span className={styles.eyebrow}>Get in Touch</span>
            <h1>Request a Custom Quote</h1>
            <p>
              Tell us about your packaging challenges. Our engineering team will review your specifications and provide a detailed solution.
            </p>

            <div className={styles.contactDetails}>
              <div className={styles.contactItem} onPointerMove={handlePointerSheen}>
                <span className={styles.contactIconWrap} aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div className={styles.contactText}>
                  <strong>Email</strong>
                  <a href="mailto:sales@polyveda.com">sales@polyveda.com</a>
                </div>
              </div>

              <div className={styles.contactItem} onPointerMove={handlePointerSheen}>
                <span className={styles.contactIconWrap} aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div className={styles.contactText}>
                  <strong>Phone</strong>
                  <a href="tel:+919876543210">+91 98765 43210</a>
                </div>
              </div>

              <div className={styles.contactItem} onPointerMove={handlePointerSheen}>
                <span className={styles.contactIconWrap} aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div className={styles.contactText}>
                  <strong>Headquarters</strong>
                  <span>Industrial Tech Park, Building 4, Mumbai, IN 400001</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.formWrapper} onPointerMove={handlePointerSheen}>
            <MultiStepForm source="ContactPage" theme="light" />
          </div>
        </div>
      </div>
    </main>
  );
}
