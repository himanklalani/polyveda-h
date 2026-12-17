'use client';

import React, { useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import styles from './Capabilities.module.css';

const STEPS = [
  {
    num: '01',
    title: 'Design & Sample Building',
    body: 'Send us your part drawing or odd-shaped component. We model a container around it in 3D and cut working physical samples within days before any production run begins.',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417732/polyveda/capabilities/design-prototyping.jpg',
  },
  {
    num: '02',
    title: 'CNC & Die Cutting',
    body: 'Flatbed die-cutters and CNC routers slice crisp fold lines, locking tabs, and slotted divider inserts aligned to sheet strength so containers hold tall stacking loads.',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417733/polyveda/capabilities/custom-die-cutting.jpg',
  },
  {
    num: '03',
    title: 'Heat-Welded Seams & Sealed Edges',
    body: 'We fuse sheet seams cleanly with heat and pressure, leaving no loose staples or glue to fail when wet. Edge sealing closes open flutes shut to keep out dirt, rinse water, and dust.',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417735/polyveda/capabilities/heat-welding.jpg',
  },
  {
    num: '04',
    title: 'Screen & Digital Sheet Printing',
    body: 'Crisp screen printing for high-volume routes and full-color digital printing for store displays or barcodes. Primed ink bonds securely through outdoor sun and repeat factory washes.',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417738/polyveda/capabilities/screen-digital-printing.jpg',
  },
];

function TimelineItem({ step, i }: { step: (typeof STEPS)[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const shouldReduceMotion = Boolean(useReducedMotion());
  const isEven = i % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className={`${styles.timelineItem} ${isEven ? '' : styles.timelineReversed}`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.timelineNodeWrapper}>
        <div className={styles.timelineNode}>{step.num}</div>
      </div>

      <div className={styles.timelineContent}>
        <div className={styles.textContent}>
          <h2 className={styles.stepTitle}>{step.title}</h2>
          <p className={styles.stepBody}>{step.body}</p>
        </div>

        <div className={styles.imageContent}>
          <Image
            src={step.image}
            alt={step.title}
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className={styles.stepImage}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function CapabilitiesPage() {
  const specsRef = useRef<HTMLDivElement>(null);
  const specsInView = useInView(specsRef, { once: true, margin: '-60px' });
  const shouldReduceMotion = Boolean(useReducedMotion());

  const handleCardPointerMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div className={styles.page}>
      {/* Airy Hero */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <motion.h1
            className={styles.heroTitle}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            Custom PP manufacturing<br />from file to floor.
          </motion.h1>
          <motion.p
            className={styles.heroSub}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Four production stages built specifically around twin-wall polypropylene sheets for repeatable sizing and long container life.
          </motion.p>
        </div>
      </section>

      {/* Living Tolerance Bento Banner */}
      <section className={styles.toleranceBanner}>
        <div className={styles.container}>
          <div className={styles.toleranceBento} onMouseMove={handleCardPointerMove}>
            <div className={styles.tolStatWrap}>
              <div className={styles.tolSonarWrap} aria-hidden="true">
                <span className={styles.tolDot} />
                <span className={styles.tolRing} />
              </div>
              <div className={styles.tolStat}>
                ±0.5<span className={styles.tolUnit}>mm</span>
              </div>
            </div>
            <div className={styles.tolText}>
              <h2>Consistent fit across every batch.</h2>
              <p>
                Accurate pocket and panel sizing keeps containers sliding smoothly through conveyors, racks, and loaded factory pallets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className={styles.timelineSection}>
        <div className={styles.container}>
          <div className={styles.timelineWrapper}>
            <div className={styles.centerLine} />
            {STEPS.map((step, i) => (
              <TimelineItem key={step.num} step={step} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Sheet Options */}
      <section className={styles.specsSection} ref={specsRef}>
        <div className={styles.container}>
          <motion.h2
            className={styles.sectionTitle}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={specsInView ? { opacity: 1, y: 0 } : {}}
          >
            Sheet Options &amp; Finishes
          </motion.h2>

          <div className={styles.bentoGrid}>
            <motion.div
              className={`${styles.bentoCard} ${styles.bentoSky}`}
              onMouseMove={handleCardPointerMove}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={specsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.06 }}
            >
              <div className={styles.bentoIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                  <polyline points="16 6 12 2 8 6" />
                  <line x1="12" y1="2" x2="12" y2="15" />
                </svg>
              </div>
              <h3>Thickness Range</h3>
              <div className={styles.bentoLargeText}>2mm to 20mm</div>
              <p>
                Multiple wall thickness and sheet density weights so boxes carry heavy parts while staying light to lift.
              </p>
            </motion.div>

            <motion.div
              className={`${styles.bentoCard} ${styles.bentoMint}`}
              onMouseMove={handleCardPointerMove}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={specsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.14 }}
            >
              <div className={styles.bentoIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <h3>Surface Treatment</h3>
              <div className={styles.bentoLargeText}>Print-Primed Surface</div>
              <p>
                Sheets are primed during production so logos, safety instructions, and scannable barcodes resist peeling under regular use.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products We Make */}
      <section className={styles.productsWeSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Products built in our plant</h2>
          <div className={styles.productLinkGrid}>
            <Link href="/products/pp-corrugated-boxes" className={styles.productLink}>
              <span>PP Corrugated Boxes →</span>
            </Link>
            <Link href="/products/custom-pp-trays" className={styles.productLink}>
              <span>Custom PP Trays →</span>
            </Link>
            <Link href="/products/pp-trunks-crates" className={styles.productLink}>
              <span>PP Trunks &amp; Crates →</span>
            </Link>
            <Link href="/products/floor-protection-sheets" className={styles.productLink}>
              <span>Floor Protection Sheets →</span>
            </Link>
            <Link href="/products/signage-retail-displays" className={styles.productLink}>
              <span>Signage &amp; Retail Displays →</span>
            </Link>
            <Link href="/quality" className={styles.productLink}>
              <span>Strength &amp; Batch Checks →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2 className={styles.ctaHeading}>Have an unusual part or size in mind?</h2>
          <p className={styles.ctaSub}>
            Share your dimensions and weight requirements and we will build a physical trial box.
          </p>
          <Link href="/contact?intent=trial" className={styles.ctaBtn}>
            Request a prototype
          </Link>
        </div>
      </section>
    </div>
  );
}
