'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { usePreloader } from '@/context/PreloaderContext';
import styles from './Hero.module.css';

const HERO_VIDEO_AV1_URL = '/notbad.av1.mp4';
const HERO_VIDEO_FALLBACK_URL = '/notbad.mp4';
const HERO_POSTER_URL =
  'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417719/polyveda/hero-masterpiece.jpg';

const REEL_CHAPTERS = [
  { until: 2.6, code: '01', name: 'Static-Safe Tray' },
  { until: 3.6, code: '02', name: 'PP Box' },
  { until: 4.7, code: '03', name: 'Heavy Crate' },
  { until: 6.7, code: '04', name: 'Fluted Sheet' },
  { until: 7.9, code: '05', name: 'CNC Cavity' },
  { until: 11.3, code: '06', name: 'Waterproof' },
  { until: 99, code: '07', name: 'Twin-Wall' },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { setLoadProgress } = usePreloader();
  const [chapter, setChapter] = useState(REEL_CHAPTERS[0]);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean | null>(null);
  const maxProgressRef = useRef(0);
  const completedRef = useRef(false);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const pushProgress = useCallback(
    (pct: number) => {
      if (pct > maxProgressRef.current) {
        maxProgressRef.current = pct;
        setLoadProgress(pct);
      }
    },
    [setLoadProgress]
  );

  const markReady = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    maxProgressRef.current = 100;
    setLoadProgress(100);
  }, [setLoadProgress]);

  // Detect active viewport so only one video element buffers instead of two competing streams
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Track real hero video buffering progress until ready to play smoothly (with 12s safety fallback)
  useEffect(() => {
    if (shouldReduceMotion) {
      markReady();
      return;
    }

    pushProgress(15);

    const el = videoRef.current;
    if (el) {
      el.defaultMuted = true;
      el.muted = true;
      el.volume = 0;

      // Already buffered enough from cache
      if (el.readyState >= 3) {
        el.play().catch(() => {});
        markReady();
        return;
      }
    }

    const fallbackTimer = setTimeout(() => {
      markReady();
    }, 12000);

    return () => clearTimeout(fallbackTimer);
  }, [isMobileViewport, shouldReduceMotion, pushProgress, markReady]);

  const handleVideoProgress = useCallback(() => {
    if (completedRef.current) return;
    const el = videoRef.current;
    if (!el || !el.duration || !Number.isFinite(el.duration) || el.buffered.length === 0) {
      return;
    }
    const bufferedEnd = el.buffered.end(el.buffered.length - 1);
    const ratio = Math.min(1, bufferedEnd / el.duration);
    const pct = Math.min(95, Math.max(20, Math.round(20 + ratio * 75)));
    pushProgress(pct);
  }, [pushProgress]);

  const handleVideoReady = useCallback(() => {
    const el = videoRef.current;
    if (el) {
      el.defaultMuted = true;
      el.muted = true;
      el.volume = 0;
      el.play().catch(() => {});
    }
    markReady();
  }, [markReady]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.65], [0, -32]);

  const handleTimeUpdate = () => {
    const t = videoRef.current?.currentTime ?? 0;
    const match = REEL_CHAPTERS.find((c) => t < c.until) ?? REEL_CHAPTERS[0];
    setChapter((prev) => (prev.code === match.code ? prev : match));
  };

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Polyveda Reusable PP Packaging Hero">
      {/* Fullscreen Studio Daylight Backdrop (Muted Exhibition Reel) */}
      <motion.div
        className={styles.mediaLayer}
        style={shouldReduceMotion ? undefined : { scale: imgScale, y: imgY }}
        initial={shouldReduceMotion ? false : { scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      >
        {shouldReduceMotion ? (
          <Image
            src={HERO_POSTER_URL}
            alt="Polyveda cobalt blue twin-wall polypropylene pallet container, matte grey corrugated crate, fluted sheets, and charcoal conductive ESD tray in a sunlit studio gallery"
            fill
            priority
            quality={95}
            sizes="100vw"
            className={styles.heroImage}
            onLoad={markReady}
          />
        ) : (
          isMobileViewport === false && (
            <video
              ref={videoRef}
              poster={HERO_POSTER_URL}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Polyveda reusable polypropylene packaging macro exhibition reel"
              className={styles.heroVideo}
              onProgress={handleVideoProgress}
              onCanPlayThrough={handleVideoReady}
              onPlaying={handleVideoReady}
              onError={markReady}
              onTimeUpdate={handleTimeUpdate}
            >
              <source src={HERO_VIDEO_AV1_URL} type='video/mp4; codecs="av01.0.04M.08"' />
              <source src={HERO_VIDEO_FALLBACK_URL} type="video/mp4" />
            </video>
          )
        )}
      </motion.div>

      <div className={styles.copySpotScrim} aria-hidden="true" />
      <div className={styles.bottomFeather} aria-hidden="true" />

      {/* Editorial Typography Overlay */}
      <motion.div
        className={styles.contentContainer}
        style={shouldReduceMotion ? undefined : { opacity: copyOpacity, y: copyY }}
      >
        <div className={styles.copyBlock}>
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
            Zero paper dust. 50+ factory trips.
          </motion.p>

          <motion.div
            className={styles.ctaRow}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href="/contact?intent=trial" className={styles.primaryBtn}>
              <span>Order Trial Sample</span>
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <a href="#roi-calculator" className={styles.secondaryBtn}>
              Calculate 50-Trip Savings
            </a>
          </motion.div>
        </div>

        {/* Mobile-Only Framed Exhibition Reel + Flowing Spec Ticker */}
        <div className={styles.mobileHeroShowcase}>
          <div className={styles.mobilePhotoFrame}>
            {shouldReduceMotion ? (
              <Image
                src={HERO_POSTER_URL}
                alt="Polyveda twin-wall polypropylene pallet container, corrugated box, sheets, and ESD tray"
                fill
                priority
                sizes="100vw"
                className={styles.mobilePhotoImg}
              />
            ) : (
              isMobileViewport === true && (
                <video
                  ref={videoRef}
                  poster={HERO_POSTER_URL}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Polyveda reusable polypropylene packaging macro exhibition reel"
                  className={styles.mobileVideo}
                  onProgress={handleVideoProgress}
                  onCanPlayThrough={handleVideoReady}
                  onPlaying={handleVideoReady}
                  onError={markReady}
                >
                  <source src={HERO_VIDEO_AV1_URL} type='video/mp4; codecs="av01.0.04M.08"' />
                  <source src={HERO_VIDEO_FALLBACK_URL} type="video/mp4" />
                </video>
              )
            )}
            <div className={styles.mobileTickerBar} aria-hidden="true">
              <div className={styles.mobileTickerTrack}>
                <span>50+ Factory Trips · 100% Waterproof PP · Static-Safe Options · Zero Paper Dust · 100% Recyclable</span>
                <span>50+ Factory Trips · 100% Waterproof PP · Static-Safe Options · Zero Paper Dust · 100% Recyclable</span>
              </div>
            </div>
          </div>

          <div className={styles.mobileMetricsRow}>
            <div className={styles.mobileMetricCard}>
              <span className={styles.mobileMetricVal}>50+</span>
              <span className={styles.mobileMetricLabel}>Factory Trips</span>
            </div>
            <div className={styles.mobileMetricCard}>
              <span className={styles.mobileMetricVal}>2–20mm</span>
              <span className={styles.mobileMetricLabel}>Twin-Wall PP</span>
            </div>
            <div className={styles.mobileMetricCard}>
              <span className={styles.mobileMetricVal}>75%</span>
              <span className={styles.mobileMetricLabel}>Space Saved</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Minimal Right-Edge Exhibition Wing */}
      <motion.div
        className={styles.sideWingTab}
        initial={shouldReduceMotion ? false : { x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <span className={styles.sideWingCode}>{chapter.code}</span>
        <span className={styles.sideWingName}>{chapter.name}</span>
      </motion.div>
    </section>
  );
}
