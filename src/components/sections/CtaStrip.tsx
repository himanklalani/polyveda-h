'use client';

import React, { useCallback, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import styles from './CtaStrip.module.css';

const SHOWCASE_PRODUCTS = [
  { src: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417748/polyveda/products/prod-box.png', label: 'PP Corrugated Boxes · 50+ Trips' },
  { src: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417750/polyveda/products/prod-tray.png', label: 'Custom CNC Trays · Static-Safe' },
  { src: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417752/polyveda/products/prod-crate.png', label: 'Collapsible Crates · 500+ kg' },
  { src: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417754/polyveda/products/prod-floor-sheet.png', label: 'Floor Protection · Reusable' },
  { src: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417755/polyveda/products/prod-display.png', label: 'Display Stands · UV Printed' },
];

export function CtaStrip() {
  const [activeIdx, setActiveIdx] = useState(0);
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SHOWCASE_PRODUCTS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  const handlePointerMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  const currentItem = SHOWCASE_PRODUCTS[activeIdx];

  return (
    <div className={styles.ctaStrip} onMouseMove={handlePointerMove}>
      <div className={styles.ctaCopy}>
        <h2>Ready to replace cardboard?</h2>
        <p>
          Custom PP boxes, trays, and crates built for closed-loop routes.
        </p>
        {/* Mobile-Only Continuous Horizontal Product Marquee */}
        <div className={styles.mobileMarqueeWrap} aria-hidden="true">
          <div className={styles.mobileMarqueeTrack}>
            {[...SHOWCASE_PRODUCTS, ...SHOWCASE_PRODUCTS].map((item, idx) => (
              <div key={`${item.src}-${idx}`} className={styles.mobileMarqueePill}>
                <Image src={item.src} alt="" width={28} height={28} className={styles.marqueeThumb} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.ctaButtons}>
          <Link href="/contact">
            <Button variant="primary">Request Custom Quote</Button>
          </Link>
          <Link href="/capabilities">
            <Button variant="outline">View Capabilities</Button>
          </Link>
        </div>
      </div>

      {/* Backgroundless Auto-Cycling 3D Product Stage */}
      <div className={styles.stageVisual} aria-hidden="true">
        <div className={styles.stageDisc} />
        <svg className={styles.orbitBeamSvg} viewBox="0 0 240 240" fill="none">
          <circle
            cx="120"
            cy="120"
            r="108"
            stroke="rgba(0, 102, 250, 0.14)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle
            cx="120"
            cy="120"
            r="108"
            stroke="#0066FA"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="64 614"
            className={styles.orbitBeamArc}
          />
        </svg>

        <div className={styles.stageProductFrame}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentItem.src}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12, scale: 0.94 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className={styles.stageMotionInner}
            >
              <Image
                src={currentItem.src}
                alt={currentItem.label}
                width={205}
                height={205}
                className={styles.stageImage}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={styles.stageCaptionPill}>{currentItem.label}</div>
      </div>
    </div>
  );
}
