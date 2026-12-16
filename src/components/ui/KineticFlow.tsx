'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, animate, useInView, useReducedMotion } from 'framer-motion';
import styles from './KineticFlow.module.css';

function CountUpMetric({
  target,
  suffix = '',
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || !inView || target === 0) return;

    const controls = animate(0, target, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setVal(Math.round(latest)),
    });
    return controls.stop;
  }, [inView, target, shouldReduceMotion]);

  return (
    <span ref={ref}>
      {shouldReduceMotion || target === 0 ? target : val}
      {suffix}
    </span>
  );
}

export function KineticFlow() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const handleCardPointerMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  const cardReveal = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 as const },
          transition: { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className={styles.section} aria-label="Six reasons teams replace cardboard">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Six reasons teams replace cardboard</h2>
          <p className={styles.subheading}>
            Common failure points across plants, cold chains, and warehouses.
          </p>
        </div>

        {/* Mobile-Only Slim Intro Banner above Horizontal 74vw Peek Carousel */}
        <div className={styles.mobileDarkBanner}>
          <span className={styles.anchorCaption}>Where single-use cardboard fails</span>
          <p className={styles.mobileBannerText}>
            Across plant floors and warehouses, the same six paper carton failures repeat every dispatch.
          </p>
        </div>

        {/* 12-Column Asymmetric Tactile 3D Bento Grid / Mobile 74vw Peek Carousel */}
        <div className={styles.bentoGrid}>
          {/* 1. Top-Left Dark Anchor Card (Cols 1-6, Row 1) */}
          <motion.div
            {...cardReveal(0)}
            onMouseMove={handleCardPointerMove}
            className={`${styles.card} ${styles.cardDarkAnchor}`}
          >
            <p className={styles.anchorStatement}>
              Across plant floors and warehouses, the same six paper carton failures repeat every dispatch.
            </p>
            <span className={styles.anchorCaption}>Where single-use cardboard fails</span>
          </motion.div>

          {/* 2. Top-Right Tall Hero Bento (Cols 7-12, Rows 1-2) */}
          <motion.div
            {...cardReveal(0.06)}
            onMouseMove={handleCardPointerMove}
            className={`${styles.card} ${styles.cardTallHero} ${styles.tonePeach}`}
          >
            <div className={styles.metricBlockHero}>
              <div className={styles.heroNumber}>
                <CountUpMetric target={84} suffix="%" />
              </div>
              <h3 className={styles.cardTitle}>Higher repeat cost</h3>
              <p className={styles.cardDesc}>
                Rebuying cartons every dispatch compounds quickly across 50+ return trips.
              </p>
            </div>
            <div className={styles.artHeroWrap} aria-hidden="true">
              <Image
                src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417724/polyveda/bento/problem-cost.png"
                alt=""
                width={380}
                height={380}
                className={styles.artRender}
              />
            </div>
          </motion.div>

          {/* 3. Middle Left 1 (Cols 1-3, Row 2) */}
          <motion.div
            {...cardReveal(0.1)}
            onMouseMove={handleCardPointerMove}
            className={`${styles.card} ${styles.cardMidLeft} ${styles.toneLavender}`}
          >
            <div className={styles.metricBlockSmall}>
              <div className={styles.midNumber}>
                <CountUpMetric target={50} suffix="+" />
              </div>
              <h3 className={styles.cardTitle}>Trips per box</h3>
              <p className={styles.cardDesc}>
                One PP box replaces dozens of crushed cartons.
              </p>
            </div>
            <div className={styles.artCornerWrap} aria-hidden="true">
              <Image
                src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417725/polyveda/bento/problem-stack.png"
                alt=""
                width={220}
                height={220}
                className={styles.artRender}
              />
            </div>
          </motion.div>

          {/* 4. Middle Left 2 (Cols 4-6, Row 2) */}
          <motion.div
            {...cardReveal(0.14)}
            onMouseMove={handleCardPointerMove}
            className={`${styles.card} ${styles.cardMidRight} ${styles.toneCream}`}
          >
            <div className={styles.metricBlockSmall}>
              <div className={styles.midNumber}>
                <CountUpMetric target={0} suffix="%" />
              </div>
              <h3 className={styles.cardTitle}>Moisture sag</h3>
              <p className={styles.cardDesc}>
                Rain and cold rooms soak paper; PP stays rigid.
              </p>
            </div>
            <div className={styles.artCornerWrap} aria-hidden="true">
              <Image
                src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417726/polyveda/bento/problem-water.png"
                alt=""
                width={220}
                height={220}
                className={styles.artRender}
              />
            </div>
          </motion.div>

          {/* 5. Bottom Left Wide Bento (Cols 1-6, Row 3) */}
          <motion.div
            {...cardReveal(0.18)}
            onMouseMove={handleCardPointerMove}
            className={`${styles.card} ${styles.cardBottomWide} ${styles.toneMintAqua}`}
          >
            <div className={styles.metricBlockWide}>
              <div className={styles.midNumber}>
                <CountUpMetric target={75} suffix="%" />
              </div>
              <h3 className={styles.cardTitle}>Return space saved</h3>
              <p className={styles.cardDesc}>
                Fold flat after unloading to fit 4× more empties per return truck.
              </p>
            </div>
            <div className={styles.artWideWrap} aria-hidden="true">
              <Image
                src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417727/polyveda/bento/problem-fold.png"
                alt=""
                width={280}
                height={280}
                className={styles.artRender}
              />
            </div>
          </motion.div>

          {/* 6. Bottom Mid Bento (Cols 7-9, Row 3) */}
          <motion.div
            {...cardReveal(0.22)}
            onMouseMove={handleCardPointerMove}
            className={`${styles.card} ${styles.cardBottomMid} ${styles.toneSand}`}
          >
            <div className={styles.metricBlockSmall}>
              <div className={styles.midNumber}>
                <CountUpMetric target={0} />
              </div>
              <h3 className={styles.cardTitle}>Paper dust</h3>
              <p className={styles.cardDesc}>
                Sealed PP trays keep electronics spotless.
              </p>
            </div>
            <div className={styles.artCornerWrap} aria-hidden="true">
              <Image
                src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417730/polyveda/bento/problem-dust.png"
                alt=""
                width={220}
                height={220}
                className={styles.artRender}
              />
            </div>
          </motion.div>

          {/* 7. Bottom Right Bento (Cols 10-12, Row 3) */}
          <motion.div
            {...cardReveal(0.26)}
            onMouseMove={handleCardPointerMove}
            className={`${styles.card} ${styles.cardBottomRight} ${styles.tonePeriwinkle}`}
          >
            <div className={styles.metricBlockSmall}>
              <div className={styles.midNumber}>
                <CountUpMetric target={100} suffix="%" />
              </div>
              <h3 className={styles.cardTitle}>Recyclable PP</h3>
              <p className={styles.cardDesc}>
                No export delays; worn boxes become new sheets.
              </p>
            </div>
            <div className={styles.artCornerWrap} aria-hidden="true">
              <Image
                src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417731/polyveda/bento/problem-recycle.png"
                alt=""
                width={220}
                height={220}
                className={styles.artRender}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
