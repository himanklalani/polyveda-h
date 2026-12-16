'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, Variants } from 'framer-motion';
import { StatCounter } from '@/components/ui/StatCounter';
import { FeatureFlipper } from '@/components/ui/FeatureFlipper';
import { ScrollTextFade } from '@/components/ui/ScrollTextFade';
import { Recycle, Factory } from 'lucide-react';
import { handlePointerSheen } from '@/lib/pointerSheen';
import styles from './About.module.css';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 18, delay: i * 0.08 },
  }),
};

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {children}
    </motion.div>
  );
}

const ABOUT_STATEMENTS = [
  {
    title: 'No cardboard. No wood. No waste.',
    subtitle:
      'Polyveda focuses strictly on twin-wall polypropylene sheets and containers so every weld, crease, and cut holds up over dozens of trips.',
  },
  {
    title: 'Tough enough for busy shipping lanes.',
    subtitle:
      'Corrugated polypropylene folds like a carton while handling heavy stacks, rain, and conveyor transfers that ruin cardboard in a single trip.',
  },
  {
    title: 'Waterproof and easy to wash.',
    subtitle:
      'It does not soak up rain, oil, or rinse water. From chilled food storage to damp loading bays, box walls stay stiff and clean.',
  },
  {
    title: 'Sized directly around your load.',
    subtitle:
      'We cut sheet thickness, crease lines, and foam inserts to match your exact parts instead of forcing standard cartons to do the job.',
  },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroAmbient} />
        <div className={styles.container}>
          <motion.h1
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 48 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 70, damping: 16, delay: 0.12 }}
          >
            We build packaging<br />that gets reused.
          </motion.h1>
          <motion.p
            className={styles.heroSub}
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 70, damping: 16, delay: 0.28 }}
          >
            Single-use cardboard works until rain, weight, or daily handling break the box down. Polyveda builds waterproof polypropylene boxes, trays, and crates that stay in service trip after trip.
          </motion.p>
        </div>
      </section>

      {/* Mission Statements */}
      <ScrollTextFade items={ABOUT_STATEMENTS} />

      {/* Stats Strip */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            <StatCounter
              value="50+"
              label="Average factory trips per unit"
              note="vs. 1 to 3 trips for standard cardboard"
            />
            <StatCounter
              value="75%"
              label="Return truck space saved"
              note="With collapsible fold-flat PP walls"
            />
            <StatCounter
              value="100%"
              label="Recyclable polypropylene"
              note="Ground cleanly into fresh industrial sheets"
            />
          </div>
        </div>
      </section>

      {/* PP Advantage */}
      <section className={styles.ppSection}>
        <div className={styles.container}>
          <AnimatedSection className={styles.ppGrid}>
            <motion.div variants={fadeUp} custom={0}>
              <h2 className={styles.ppHeading}>Why teams replace cardboard and wood with PP</h2>
            </motion.div>
            <div className={styles.ppCards}>
              {[
                {
                  label: 'Zero Water Damage',
                  body: 'Polypropylene absorbs zero water. Paper cartons can soak up moisture in damp trucks and lose stacking strength, leading to crushed bottom boxes.',
                },
                {
                  label: 'No Splinters or Paper Dust',
                  body: 'Cardboard sheds paper fibers and wood crates leave splinters on the floor. Sealed PP sheets wipe clean and protect sensitive electronics and painted trim.',
                },
                {
                  label: 'Lighter Shipping Weight',
                  body: 'Reinforced twin-wall PP trunks carry heavy components up to 500kg without the excess dead weight of nailed wooden boxes.',
                },
                {
                  label: 'Simple Factory Washing',
                  body: 'Containers tolerate wiping, industrial washdowns, and cold-room transfers from -20°C to +80°C without peeling or softening.',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className={styles.ppCard}
                  variants={fadeUp}
                  custom={i + 1}
                  onPointerMove={handlePointerSheen}
                >
                  <span className={styles.ppCardLabel}>{item.label}</span>
                  <p className={styles.ppCardBody}>{item.body}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Core Pillars */}
      <section className={styles.ppSection} style={{ borderTop: 'none', paddingBottom: '120px' }}>
        <div className={styles.container}>
          <AnimatedSection>
            <FeatureFlipper
              item1={{
                id: 'sustain',
                title: 'Less Scrap, Fewer Reorders',
                description:
                  'One reusable polypropylene container replaces dozens of single-use cartons over its working life. Once worn out, clean PP panels shred and extrude back into fresh sheets.',
                icon: Recycle,
                imageSrc: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417722/polyveda/polyveda-facility.jpg',
              }}
              item2={{
                id: 'engineer',
                title: 'Built to Stay Rigid',
                description:
                  'Heat-welded seams, custom CNC cutouts, and optional foam inserts keep containers steady across conveyor drops, wash stations, and stacked pallet runs.',
                icon: Factory,
                imageSrc: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417735/polyveda/capabilities/heat-welding.jpg',
              }}
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Internal Links Strip */}
      <section className={styles.internalLinksSection}>
        <div className={styles.container}>
          <div className={styles.internalLinksGrid}>
            <Link href="/capabilities" className={styles.internalLinkCard} onPointerMove={handlePointerSheen}>
              <h3>See how we make it →</h3>
              <p>Design prototyping, die-cutting, heat welding, and sheet printing under one roof.</p>
            </Link>
            <Link href="/products" className={styles.internalLinkCard} onPointerMove={handlePointerSheen}>
              <h3>Browse the product range →</h3>
              <p>Boxes, custom slotted trays, heavy-duty crates, floor sheets, and display stands.</p>
            </Link>
            <Link href="/quality" className={styles.internalLinkCard} onPointerMove={handlePointerSheen}>
              <h3>Strength &amp; batch checks →</h3>
              <p>How we check load strength, sheet flatness, static control, and dimension accuracy.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <AnimatedSection className={styles.ctaInner}>
            <motion.h2 className={styles.ctaHeading} variants={fadeUp} custom={0}>
              Ready to stop buying single-use boxes?
            </motion.h2>
            <motion.p className={styles.ctaSub} variants={fadeUp} custom={1}>
              Tell us your box size or part weight to test a reusable Polyveda sample on your line.
            </motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <Link href="/contact?intent=trial" className={styles.ctaBtn}>
                Request a Sample
              </Link>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
