'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { usePreloader } from '@/context/PreloaderContext';
import styles from './Hero.module.css';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { setLoadProgress } = usePreloader();
  const shouldReduceMotion = Boolean(useReducedMotion());

  // Complete preloader bar once hero mounts (cached Image onLoad may fire synchronously)
  useEffect(() => {
    const t1 = setTimeout(() => setLoadProgress(70), 60);
    const t2 = setTimeout(() => setLoadProgress(100), 420);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [setLoadProgress]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle Awwwards depth parallax + micro-zoom on scroll away
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.65], [0, -32]);

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Polyveda Reusable PP Packaging Hero">
      {/* ── Fullscreen Studio Daylight Backdrop ── */}
      <motion.div
        className={styles.mediaLayer}
        style={shouldReduceMotion ? undefined : { scale: imgScale, y: imgY }}
        initial={shouldReduceMotion ? false : { scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/hero-masterpiece.jpg"
          alt="Polyveda cobalt blue twin-wall polypropylene pallet container, matte grey corrugated crate, fluted sheets, and charcoal conductive ESD tray in a sunlit studio gallery"
          fill
          priority
          quality={95}
          sizes="100vw"
          className={styles.heroImage}
          onLoad={() => setLoadProgress(100)}
        />
      </motion.div>

      {/* Directional left/top readability feather leaving product ensemble completely clear */}
      <div className={styles.readabilityScrim} aria-hidden="true" />
      <div className={styles.bottomFeather} aria-hidden="true" />

      {/* ── Editorial Typography Overlay ── */}
      <motion.div
        className={styles.contentContainer}
        style={shouldReduceMotion ? undefined : { opacity: copyOpacity, y: copyY }}
      >
        <div className={styles.copyBlock}>
          <motion.span
            className={styles.eyebrow}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            Polyveda · Reusable PP Systems
          </motion.span>

          <motion.h1
            className={styles.title}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Engineered to endure.
            <span className={styles.titleAccent}>Designed to reuse.</span>
          </motion.h1>

          <motion.p
            className={styles.subtitle}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            Reusable twin-wall PP crates, CNC-cut ESD trays, and floor sheets built for 50+ factory trips.
          </motion.p>

          <motion.div
            className={styles.ctaRow}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href="/products" className={styles.primaryBtn}>
              <span>Explore Products</span>
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <Link href="/contact" className={styles.secondaryBtn}>
              Request Quote
            </Link>
          </motion.div>
        </div>

        {/* Mobile-Only Framed Studio Photo + Flowing Spec Ticker */}
        <div className={styles.mobileHeroShowcase}>
          <div className={styles.mobilePhotoFrame}>
            <Image
              src="/hero-masterpiece.jpg"
              alt="Polyveda twin-wall polypropylene pallet container, corrugated box, sheets, and ESD tray"
              fill
              priority
              sizes="100vw"
              className={styles.mobilePhotoImg}
            />
            <div className={styles.mobileTickerBar} aria-hidden="true">
              <div className={styles.mobileTickerTrack}>
                <span>50+ Factory Trips · 100% Waterproof PP · CNC ESD-Safe · Zero Paper Dust · 100% Recyclable</span>
                <span>50+ Factory Trips · 100% Waterproof PP · CNC ESD-Safe · Zero Paper Dust · 100% Recyclable</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quiet bottom-right scroll cue */}
      <motion.a
        href="#products-showcase"
        className={styles.scrollCue}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.5 }}
      >
        <span>Scroll to explore</span>
        <ArrowDown size={14} strokeWidth={2} className={styles.scrollCueArrow} aria-hidden="true" />
      </motion.a>
    </section>
  );
}
