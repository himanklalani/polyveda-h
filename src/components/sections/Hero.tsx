'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { usePreloader } from '@/context/PreloaderContext';
import { handlePointerSheen } from '@/lib/pointerSheen';
import { HeroLifecycleVisual } from './HeroLifecycleVisual';
import styles from './Hero.module.css';

interface LifecycleStage {
  id: string;
  num: string;
  label: string;
  spec: string;
  detail: string;
}

const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: 'extrude',
    num: '01',
    label: 'Extrude Twin-Wall PP',
    spec: '2mm – 20mm',
    detail: 'Waterproof virgin or recycled polypropylene corrugated sheet extruded with structural flutes.',
  },
  {
    id: 'fabricate',
    num: '02',
    label: 'CNC Cut & Ultrasonic Seal',
    spec: '±0.5mm Fit',
    detail: 'Automated CNC cavities and welded edges eliminate glue joints and open paper fibers.',
  },
  {
    id: 'circulate',
    num: '03',
    label: 'Closed-Loop Transit',
    spec: '50+ Trips',
    detail: 'Runs through wet docks, cleanrooms, and factory shuttles where cartons crush or soak.',
  },
  {
    id: 'recycle',
    num: '04',
    label: 'Fold Flat & Regrind',
    spec: '1:4 Return',
    detail: 'Collapses flat for return freight and shreds into Category 5 feedstock after retirement.',
  },
];

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { setLoadProgress } = usePreloader();
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [activeStage, setActiveStage] = useState<number>(0);
  const lastScrollBucketRef = useRef<number>(0);

  // Signal instant readiness to Preloader (no 160-JPEG download lock)
  useEffect(() => {
    const t1 = setTimeout(() => setLoadProgress(65), 80);
    const t2 = setTimeout(() => setLoadProgress(100), 260);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [setLoadProgress]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextBucket = Math.min(3, Math.floor(Math.max(0, latest) * 4));
    if (nextBucket !== lastScrollBucketRef.current) {
      lastScrollBucketRef.current = nextBucket;
      setActiveStage(nextBucket);
    }
  });

  const currentStage = LIFECYCLE_STAGES[activeStage];

  return (
    <section ref={heroRef} className={styles.heroOuter}>
      <div className={styles.stickyViewport}>
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            {/* ── Left Column: Editorial Headline + CTAs + Metrics ── */}
            <div className={styles.heroCopy}>
              <motion.span
                className={styles.eyebrow}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                Polyveda · Industrial Returnable Packaging
              </motion.span>

              <motion.h1
                className={styles.heroTitle}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                Engineered to endure.{' '}
                <span className={styles.heroTitleAccent}>Designed to reuse.</span>
              </motion.h1>

              <motion.p
                className={styles.heroLead}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                Custom polypropylene corrugated boxes, CNC-cut ESD trays, and heavy-duty returnable crates built to outlast single-use cardboard across 50+ factory trips.
              </motion.p>

              <motion.div
                className={styles.ctaRow}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href="/products" className={styles.primaryBtn}>
                  <span>Explore Products</span>
                  <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                </Link>
                <Link href="/contact" className={styles.secondaryBtn}>
                  Request Custom Quote
                </Link>
              </motion.div>

              <div className={styles.metricsRow}>
                <div className={styles.metricItem}>
                  <span className={styles.metricVal}>50+</span>
                  <span className={styles.metricLabel}>Reuse cycles per unit</span>
                </div>
                <div className={styles.metricItem}>
                  <span className={styles.metricVal}>1:4</span>
                  <span className={styles.metricLabel}>Fold-flat return ratio</span>
                </div>
                <div className={styles.metricItem}>
                  <span className={styles.metricVal}>100%</span>
                  <span className={styles.metricLabel}>Category 5 PP recyclable</span>
                </div>
              </div>
            </div>

            {/* ── Right Column: Interactive Closed-Loop Lifecycle Chamber ── */}
            <div className={styles.stageCol}>
              <div className={styles.stageChamber} onPointerMove={handlePointerSheen}>
                <div className={styles.stageHeader}>
                  <div>
                    <span className={styles.stageEyebrow}>Stage {currentStage.num} / 04</span>
                    <h2 className={styles.stageTitle}>{currentStage.label}</h2>
                  </div>
                  <span className={styles.stageSpec}>{currentStage.spec}</span>
                </div>

                <HeroLifecycleVisual stageIndex={activeStage} reduceMotion={shouldReduceMotion} />

                <p className={styles.stageDetail}>{currentStage.detail}</p>

                {/* Scroll & Click Progress Bar */}
                <div className={styles.stageTabs} role="tablist" aria-label="Product lifecycle stages">
                  {LIFECYCLE_STAGES.map((stage, idx) => {
                    const isActive = idx === activeStage;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`${styles.stageTab} ${isActive ? styles.stageTabActive : ''}`}
                        onClick={() => setActiveStage(idx)}
                      >
                        <span className={styles.tabNum}>{stage.num}</span>
                        <span className={styles.tabText}>{stage.label}</span>
                        {isActive && (
                          <motion.span
                            layoutId="heroStageIndicator"
                            className={styles.tabUnderline}
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
