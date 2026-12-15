'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, type Variants } from 'framer-motion';
import { handlePointerSheen } from '@/lib/pointerSheen';
import styles from './Quality.module.css';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function QualityClient() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  const contentRef = useRef<HTMLDivElement>(null);
  const contentInView = useInView(contentRef, { once: true, margin: '-10%' });

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroGridBackground} />
        <div className={styles.container}>
          <motion.h1
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 48 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 70, damping: 16, delay: 0.12 }}
          >
            Built consistent <br />in every batch.
          </motion.h1>
          <motion.p
            className={styles.heroSub}
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 70, damping: 16, delay: 0.24 }}
          >
            Every container is checked for wall thickness, pocket alignment, seam hold, and surface resistance before leaving our production floor.
          </motion.p>
        </div>
      </section>

      {/* Inspection & Testing Cards */}
      <section className={styles.standardsSection} ref={contentRef}>
        <div className={styles.gridBackground} />
        <div className={styles.container}>
          <div className={styles.grid}>
            <motion.div
              className={styles.card}
              variants={fadeUp}
              initial="hidden"
              animate={contentInView ? 'visible' : 'hidden'}
              transition={{ delay: 0.08 }}
              onPointerMove={handlePointerSheen}
            >
              <div className={styles.iconWrapper}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <h2 className={styles.cardTitle}>Sheet Thickness &amp; Weight Checks</h2>
              <p className={styles.cardText}>
                Extruded batches from 2mm to 20mm are measured for flat thickness and panel weight so every box holds rated stacking loads without warping.
              </p>
            </motion.div>

            <motion.div
              className={styles.card}
              variants={fadeUp}
              initial="hidden"
              animate={contentInView ? 'visible' : 'hidden'}
              transition={{ delay: 0.16 }}
              onPointerMove={handlePointerSheen}
            >
              <div className={styles.iconWrapper}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <h2 className={styles.cardTitle}>Static-Safe Sheet Testing</h2>
              <p className={styles.cardText}>
                For circuit board trays and sensitive electronics, conductive carbon batches are tested with surface probes between 10^4 and 10^8 ohms before shipping.
              </p>
            </motion.div>

            <motion.div
              className={styles.card}
              variants={fadeUp}
              initial="hidden"
              animate={contentInView ? 'visible' : 'hidden'}
              transition={{ delay: 0.24 }}
              onPointerMove={handlePointerSheen}
            >
              <div className={styles.iconWrapper}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <path d="M3 9h18" />
                  <path d="M9 21V9" />
                </svg>
              </div>
              <h2 className={styles.cardTitle}>Repeatable Cavity Cutting</h2>
              <p className={styles.cardText}>
                Programmed CNC tables and matched cutting dies hold ±0.5mm slot accuracy so stacked containers and divider frames align on packing lines.
              </p>
            </motion.div>

            <motion.div
              className={styles.card}
              variants={fadeUp}
              initial="hidden"
              animate={contentInView ? 'visible' : 'hidden'}
              transition={{ delay: 0.32 }}
              onPointerMove={handlePointerSheen}
            >
              <div className={styles.iconWrapper}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                  <path d="M22 12A10 10 0 0 0 12 2v10z" />
                </svg>
              </div>
              <h2 className={styles.cardTitle}>Crush, Stack &amp; Drop Trials</h2>
              <p className={styles.cardText}>
                Sample boxes undergo edge-crush checks, multi-tier stacking weight checks, and loaded corner drops before bulk manufacturing starts.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>Need sample boxes checked for your route?</h2>
          <p className={styles.ctaText}>
            Tell us your stack weight, freezer or yard temperature range (-20°C to +80°C), and part size to get a tested sample.
          </p>
          <Link href="/contact?intent=trial" className={styles.ctaButton}>
            Request a Trial Sample
          </Link>
        </div>
      </section>
    </div>
  );
}
