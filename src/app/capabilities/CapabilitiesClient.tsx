'use client';

import React, { useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import styles from './Capabilities.module.css';

const STEPS = [
  {
    num: '01',
    title: 'Design & Prototyping',
    body: 'Bring us your heaviest, most awkward component. Our engineers model a custom solution around it using 3D design software and digital cutting tables. You get a fully functional physical prototype within days, well before we touch production tooling.',
    image: '/capabilities/design_prototyping.jpg',
  },
  {
    num: '02',
    title: 'Custom Die-Cutting',
    body: 'Flatbed and rotary die-cutting machines hold exact tolerances for complex shapes. Intricate folds, precision locking tabs, and custom internal dividers are all engineered around the flute orientation to preserve structural integrity.',
    image: '/capabilities/custom_die_cutting.jpg',
  },
  {
    num: '03',
    title: 'Ultrasonic Welding & Edge Sealing',
    body: 'We fuse PP sheets at the molecular level using ultrasonic welding. It is stronger than any adhesive and cleaner than any staple. Edge-sealing closes open flutes completely, blocking moisture, bacteria, and dust. Required for food, pharma, and semiconductor environments.',
    image: '/capabilities/ultrasonic_welding.jpg',
  },
  {
    num: '04',
    title: 'Screen & Digital Printing',
    body: 'Multi-color screen printing for high-volume runs, high-resolution digital printing for complex graphics or serialized data. UV-cured inks bond directly to the PP substrate and remain legible after years of industrial washing and harsh handling.',
    image: '/capabilities/screen_digital_printing.jpg',
  },
];

function TimelineItem({ step, i }: { step: typeof STEPS[0]; i: number }) {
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
    <main className={styles.page}>
      {/* ── Airy Hero ── */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <motion.h1
            className={styles.heroTitle}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            From design file<br />to factory floor.
          </motion.h1>
          <motion.p
            className={styles.heroSub}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Four core manufacturing processes. Each one optimized specifically for Polypropylene corrugated, engineered cleanly around industrial tolerances.
          </motion.p>
        </div>
      </section>

      {/* ── Living Tolerance Bento Banner ── */}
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
              <h3>Cutting tolerance. Every run. No exceptions.</h3>
              <p>Precision matters when your packaging interfaces with automated conveyors, robotic pick stations, and load-rated pallet systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process Timeline ── */}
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

      {/* ── Technical Customizations Studio Bentos ── */}
      <section className={styles.specsSection} ref={specsRef}>
        <div className={styles.container}>
          <motion.h2
            className={styles.sectionTitle}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={specsInView ? { opacity: 1, y: 0 } : {}}
          >
            Technical Customizations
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
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                  <polyline points="16 6 12 2 8 6" />
                  <line x1="12" y1="2" x2="12" y2="15" />
                </svg>
              </div>
              <h3>Thickness Range</h3>
              <div className={styles.bentoLargeText}>2mm – 20mm</div>
              <p>Available in various grammages (GSM) to balance structural integrity with overall tare weight.</p>
            </motion.div>

            <motion.div
              className={`${styles.bentoCard} ${styles.bentoMint}`}
              onMouseMove={handleCardPointerMove}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={specsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.14 }}
            >
              <div className={styles.bentoIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <h3>Surface Treatment</h3>
              <div className={styles.bentoLargeText}>Corona Treated</div>
              <p>All sheets are electrically treated to increase surface energy, allowing screen and digital inks to bond permanently to the substrate.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Products We Make ── */}
      <section className={styles.productsWeSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Products we manufacture</h2>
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
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2 className={styles.ctaHeading}>Have a complex packaging challenge?</h2>
          <p className={styles.ctaSub}>Send us your component. We&apos;ll build a prototype that solves it.</p>
          <Link href="/contact" className={styles.ctaBtn}>Request a prototype</Link>
        </div>
      </section>
    </main>
  );
}
