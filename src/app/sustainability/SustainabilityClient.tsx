'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, type Variants } from 'framer-motion';
import { handlePointerSheen } from '@/lib/pointerSheen';
import styles from './Sustainability.module.css';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function SustainabilityClient() {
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
            Made to stay <br />out of the bin.
          </motion.h1>
          <motion.p
            className={styles.heroSub}
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 70, damping: 16, delay: 0.24 }}
          >
            Replacing disposable cardboard cartons with reusable polypropylene cuts baled dock scrap across 50+ factory trips while lowering ongoing spend.
          </motion.p>
        </div>
      </section>

      {/* Core Principles */}
      <section className={styles.principlesSection} ref={contentRef}>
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
              <div className={styles.cardNumber}>01</div>
              <h2 className={styles.cardTitle}>100% Recyclable PP</h2>
              <p className={styles.cardText}>
                Our twin-wall sheets are extruded from clean mono-material polypropylene with no paper laminations. At end of life, used panels shred and extrude back into industrial sheets.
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
              <div className={styles.cardNumber}>02</div>
              <h2 className={styles.cardTitle}>50+ Trips per Box</h2>
              <p className={styles.cardText}>
                One Polyveda box replaces dozens of single-use paper cartons. It ignores moisture, spilled oils, and routine handling across busy dock runs without collapsing.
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
              <div className={styles.cardNumber}>03</div>
              <h2 className={styles.cardTitle}>Fold-Flat Backhauls</h2>
              <p className={styles.cardText}>
                Collapsible containers flatten quickly after unloading, saving up to 75% of truck space on empty return routes and reducing fuel used per empty mile.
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
              <div className={styles.cardNumber}>04</div>
              <h2 className={styles.cardTitle}>Zero Paper Dust</h2>
              <p className={styles.cardText}>
                Unlike cardboard cartons that flake fibers across floors and assembly benches, wiped PP containers keep medical supplies and electronics packs dry and dust-free.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>Ready to cut single-use carton scrap?</h2>
          <p className={styles.ctaText}>
            Tell us your monthly box volume and route length to calculate material waste saved and container payback.
          </p>
          <Link href="/contact?intent=trial" className={styles.ctaButton}>
            Request a Route Review
          </Link>
        </div>
      </section>
    </div>
  );
}
