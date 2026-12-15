'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';
import styles from './CookieBanner.module.css';

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);

  // Opt-in toggles start off for explicit user choice
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  useEffect(() => {
    try {
      const hasConsented = localStorage.getItem('polyveda_cookie_consent');
      if (!hasConsented) {
        const timer = setTimeout(() => setShowBanner(true), 1500);
        return () => clearTimeout(timer);
      }
    } catch {
      // Storage blocked (e.g. private browsing); fail safely without banner crash
    }
  }, []);

  const savePreferences = (preferences: { analytics: boolean; marketing: boolean }) => {
    try {
      localStorage.setItem('polyveda_cookie_consent', JSON.stringify(preferences));
    } catch {
      // Ignore storage write failure
    }
    setShowBanner(false);
  };

  const handleAcceptAll = () => {
    savePreferences({ analytics: true, marketing: true });
  };

  const handleEssentialOnly = () => {
    savePreferences({ analytics: false, marketing: false });
  };

  const handleSaveCustom = () => {
    savePreferences({ analytics: analyticsEnabled, marketing: marketingEnabled });
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          className={styles.bannerContainer}
          role="dialog"
          aria-label="Cookie preferences"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        >
          {!showCustomize ? (
            <div className={styles.mainView}>
              <div className={styles.content}>
                <p className={styles.bannerTitle}>Privacy &amp; Cookie Settings</p>
                <p>
                  Polyveda uses essential browser storage to run the site securely and optional cookies if you choose to enable them. Read our{' '}
                  <Link href="/cookies-policy">Cookies Policy</Link> and{' '}
                  <Link href="/privacy-policy">Privacy Policy</Link>.
                </p>
              </div>
              <div className={styles.actions}>
                <Button variant="outline" onClick={handleEssentialOnly}>
                  Essential Only
                </Button>
                <Button variant="outline" onClick={() => setShowCustomize(true)}>
                  Customize
                </Button>
                <Button onClick={handleAcceptAll}>Accept All</Button>
              </div>
            </div>
          ) : (
            <div className={styles.customizeView}>
              <div className={styles.customizeHeader}>
                <p className={styles.bannerTitle}>Customize Cookie Settings</p>
                <button
                  type="button"
                  className={styles.backBtn}
                  onClick={() => setShowCustomize(false)}
                >
                  Back
                </button>
              </div>

              <div className={styles.togglesList}>
                <div className={styles.toggleRow}>
                  <div className={styles.toggleInfo}>
                    <p className={styles.toggleTitle}>Essential Storage</p>
                    <p>Required for core navigation and form security. Always active.</p>
                  </div>
                  <div
                    className={styles.toggleSwitchDisabled}
                    role="switch"
                    aria-checked="true"
                    aria-label="Essential cookies always active"
                  >
                    <div className={`${styles.toggleKnob} ${styles.knobActive}`} />
                  </div>
                </div>

                <div className={styles.toggleRow}>
                  <div className={styles.toggleInfo}>
                    <p className={styles.toggleTitle}>Analytics Cookies</p>
                    <p>Helps us understand which product pages are useful without selling data.</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={analyticsEnabled}
                    aria-label="Toggle analytics cookies"
                    className={`${styles.toggleSwitch} ${analyticsEnabled ? styles.switchActive : ''}`}
                    onClick={() => setAnalyticsEnabled(!analyticsEnabled)}
                  >
                    <div className={`${styles.toggleKnob} ${analyticsEnabled ? styles.knobActive : ''}`} />
                  </button>
                </div>

                <div className={styles.toggleRow}>
                  <div className={styles.toggleInfo}>
                    <p className={styles.toggleTitle}>Marketing Cookies</p>
                    <p>Tracks campaign referrals so we can measure ad effectiveness.</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={marketingEnabled}
                    aria-label="Toggle marketing cookies"
                    className={`${styles.toggleSwitch} ${marketingEnabled ? styles.switchActive : ''}`}
                    onClick={() => setMarketingEnabled(!marketingEnabled)}
                  >
                    <div className={`${styles.toggleKnob} ${marketingEnabled ? styles.knobActive : ''}`} />
                  </button>
                </div>
              </div>

              <div className={styles.customizeActions}>
                <Button variant="outline" onClick={handleEssentialOnly}>
                  Essential Only
                </Button>
                <Button onClick={handleSaveCustom}>Save Preferences</Button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
