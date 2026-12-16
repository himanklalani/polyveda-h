'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring, useReducedMotion, AnimatePresence } from 'framer-motion';
import styles from './ScrollZoomReveal.module.css';
import { Play, X } from 'lucide-react';

export function ScrollZoomReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  // Gentle scroll-linked motion across the normal mobile viewport pass (no scroll-jacking)
  const { scrollYProgress: mobileScrollProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'end 12%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    mass: 0.6,
  });

  const smoothMobileProgress = useSpring(mobileScrollProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.5,
  });

  const progressSource = shouldReduceMotion ? scrollYProgress : smoothProgress;
  const mobileSource = shouldReduceMotion ? mobileScrollProgress : smoothMobileProgress;

  // Desktop GPU-composited clip-path expansion (zero width/height layout recalculation)
  const clipPath = useTransform(
    progressSource,
    [0.1, 0.7],
    ['inset(37.5vh 42.5vw 37.5vh 42.5vw round 24px)', 'inset(0vh 0vw 0vh 0vw round 0px)']
  );

  // Desktop crossfade side texts out
  const textOpacity = useTransform(progressSource, [0.2, 0.4], [1, 0]);

  // Desktop fade button in towards the end of the zoom
  const buttonOpacity = useTransform(progressSource, [0.5, 0.8], [0, 1]);
  const buttonY = useTransform(progressSource, [0.5, 0.8], [60, 0]);

  // Mobile lowkey parallax & gentle breathe while scrolling past section
  const mobileCardScale = useTransform(mobileSource, [0, 0.45, 1], [0.94, 1, 0.97]);
  const mobilePhotoY = useTransform(mobileSource, [0, 1], ['-4%', '4%']);
  const mobileTopX = useTransform(mobileSource, [0, 0.45, 1], [-14, 0, 6]);
  const mobileBottomX = useTransform(mobileSource, [0, 0.45, 1], [14, 0, -6]);
  const mobileCaptionOpacity = useTransform(mobileSource, [0, 0.28, 0.85, 1], [0.65, 1, 1, 0.82]);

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
      <div className={styles.stickyContainer}>
        {/* Left / Top Text */}
        <motion.div
          className={styles.sideTextContainer}
          style={
            isMobile
              ? shouldReduceMotion
                ? undefined
                : { x: mobileTopX, opacity: mobileCaptionOpacity }
              : { opacity: textOpacity, textAlign: 'right' }
          }
        >
          <div className={styles.technicalFrame}>Polyveda</div>
        </motion.div>

        {/* Spacer maintaining centered flex alignment behind fixed clip-path stage */}
        <div className={styles.centerSpacer} aria-hidden="true" />

        {/* GPU-Composited Zooming Image Stage / Lowkey Kinetic Mobile Frame */}
        <motion.div
          className={styles.imageContainer}
          style={
            isMobile
              ? shouldReduceMotion
                ? undefined
                : { scale: mobileCardScale }
              : shouldReduceMotion
              ? undefined
              : { clipPath }
          }
        >
          <motion.div
            className={styles.mobileParallaxLayer}
            style={isMobile && !shouldReduceMotion ? { y: mobilePhotoY } : undefined}
          >
            <Image
              src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417722/polyveda/polyveda-facility.jpg"
              alt="Polyveda Automated Manufacturing Facility"
              fill
              sizes="(max-width: 768px) 94vw, 100vw"
              className={styles.image}
            />
          </motion.div>
          <div className={styles.imageScrim} aria-hidden="true" />
          <div className={styles.mobileAmbientSheen} aria-hidden="true" />

          <div className={styles.mobileTelemetryPill} aria-hidden="true">
            <span className={styles.mobileTelemetryDot} />
            <span>Automated PP Line</span>
          </div>

          <motion.button
            key={isMobile ? 'mobile-play' : 'desktop-play'}
            type="button"
            onClick={() => setShowreelOpen(true)}
            className={styles.playButton}
            initial={isMobile && !shouldReduceMotion ? { opacity: 0, y: 10, scale: 0.96 } : undefined}
            whileInView={isMobile ? { opacity: 1, y: 0, scale: 1 } : undefined}
            viewport={isMobile ? { once: true, amount: 0.25 } : undefined}
            whileTap={isMobile ? { scale: 0.96 } : undefined}
            transition={isMobile ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] } : undefined}
            style={isMobile ? undefined : { opacity: buttonOpacity, y: buttonY }}
            aria-label="Play Polyveda Manufacturing Showreel"
          >
            <span>Play Showreel</span>
            <span className={styles.iconCircle}>
              <Play size={16} fill="var(--color-bg-dark)" stroke="none" />
            </span>
          </motion.button>
        </motion.div>

        {/* Right / Bottom Text */}
        <motion.div
          className={styles.sideTextContainer}
          style={
            isMobile
              ? shouldReduceMotion
                ? undefined
                : { x: mobileBottomX, opacity: mobileCaptionOpacity }
              : { opacity: textOpacity, textAlign: 'left' }
          }
        >
          <div className={styles.technicalFrame}>Built to reuse.</div>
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
                src="https://res.cloudinary.com/xkeljar3/video/upload/f_auto,q_auto:good,vc_auto/v1797417717/polyveda/videos/showreel.mp4"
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
