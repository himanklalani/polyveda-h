'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring, useReducedMotion, AnimatePresence } from 'framer-motion';
import styles from './ScrollZoomReveal.module.css';
import { Play, X } from 'lucide-react';

export function ScrollZoomReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    mass: 0.6,
  });

  const progressSource = shouldReduceMotion ? scrollYProgress : smoothProgress;

  // GPU-composited clip-path expansion (zero width/height layout recalculation)
  const clipPath = useTransform(
    progressSource,
    [0.1, 0.7],
    ['inset(37.5vh 42.5vw 37.5vh 42.5vw round 24px)', 'inset(0vh 0vw 0vh 0vw round 0px)']
  );

  // Crossfade side texts out
  const textOpacity = useTransform(progressSource, [0.2, 0.4], [1, 0]);

  // Fade button in towards the end of the zoom
  const buttonOpacity = useTransform(progressSource, [0.5, 0.8], [0, 1]);
  const buttonY = useTransform(progressSource, [0.5, 0.8], [60, 0]);

  useEffect(() => {
    if (!showreelOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowreelOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showreelOpen]);

  return (
    <section ref={ref} className={styles.section}>
      <div className={styles.gridBackground} />

      <div className={styles.stickyContainer}>
        {/* Left Text */}
        <motion.div className={styles.sideTextContainer} style={{ opacity: textOpacity, textAlign: 'right' }}>
          <div className={styles.technicalFrame}>POLYVEDA</div>

          <div className={styles.rotatingBadge}>
            <svg viewBox="0 0 100 100" className={styles.badgeSvg} aria-hidden="true">
              <path id="circlePath" d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" fill="none" />
              <text>
                <textPath href="#circlePath" startOffset="0%" className={styles.badgeText}>
                  POLYVEDA ◆ PACKAGING ◆ ENGINEERED ◆
                </textPath>
              </text>
            </svg>
            <div className={styles.badgeCenter} />
          </div>
        </motion.div>

        {/* Spacer maintaining centered flex alignment behind fixed clip-path stage */}
        <div className={styles.centerSpacer} aria-hidden="true" />

        {/* GPU-Composited Zooming Image Stage */}
        <motion.div className={styles.imageContainer} style={{ clipPath }}>
          <Image
            src="/polyveda_facility.jpg"
            alt="Polyveda Automated Manufacturing Facility"
            fill
            sizes="100vw"
            className={styles.image}
          />
          <div className={styles.imageScrim} aria-hidden="true" />

          <motion.button
            type="button"
            onClick={() => setShowreelOpen(true)}
            className={styles.playButton}
            style={{ opacity: buttonOpacity, y: buttonY }}
            aria-label="Play Polyveda Manufacturing Showreel"
          >
            Play Showreel
            <span className={styles.iconCircle}>
              <Play size={16} fill="var(--color-bg-dark)" stroke="none" />
            </span>
          </motion.button>
        </motion.div>

        {/* Right Text */}
        <motion.div className={styles.sideTextContainer} style={{ opacity: textOpacity, textAlign: 'left' }}>
          <div className={styles.technicalFrame}>Capabilities</div>

          <div className={styles.dataPoints}>
            <div className={styles.dataPoint}>
              <span className={styles.dataLabel}>PROCESS</span>
              <span className={styles.dataValue}>CNC &amp; Ultrasonic</span>
            </div>
            <div className={styles.dataPoint}>
              <span className={styles.dataLabel}>OUTPUT</span>
              <span className={styles.dataValue}>50+ Cycle RTP</span>
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div className={styles.scrollIndicator} style={{ opacity: textOpacity }}>
          <span className={styles.scrollText}>Keep on scrolling</span>
          <div className={styles.scrollLine} />
        </motion.div>
      </div>

      {/* Showreel Modal */}
      <AnimatePresence>
        {showreelOpen && (
          <motion.div
            className={styles.modalBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowreelOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Polyveda Manufacturing Showreel"
          >
            <motion.div
              className={styles.modalPanel}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setShowreelOpen(false)}
                aria-label="Close showreel"
              >
                <X size={20} />
              </button>
              <video
                src="/Products_appearing_one_by_one_202606301200.mp4"
                controls
                autoPlay
                playsInline
                className={styles.modalVideo}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
