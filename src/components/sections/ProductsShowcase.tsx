'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  Layers,
  ShieldCheck,
  Car,
  Sparkles,
  Lock,
  TrendingUp,
} from 'lucide-react';
import styles from './ProductsShowcase.module.css';

type FilterCategory = 'all' | 'packaging' | 'trays' | 'site';

const filterTabs: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'packaging', label: 'Boxes & Crates' },
  { id: 'trays', label: 'Custom Trays' },
  { id: 'site', label: 'Sheets & Displays' },
];

const trayTiles = [
  { label: 'Auto Parts', icon: Car, active: false },
  { label: 'CNC Cut', icon: Layers, active: true },
  { label: 'Static-Safe', icon: Cpu, active: false },
  { label: 'Zero Dust', icon: Sparkles, active: true },
  { label: 'Stack Lock', icon: Lock, active: false },
  { label: 'Washable', icon: ShieldCheck, active: false },
];

export function ProductsShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [crateFolded, setCrateFolded] = useState(false);
  const [carouselProgress, setCarouselProgress] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  // Autonomous cycling state on the Trunks & Crates bento (pauses under reduced motion)
  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setInterval(() => {
      setCrateFolded((prev) => !prev);
    }, 3800);
    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  const handleCardPointerMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  const handleCarouselScroll = useCallback(() => {
    const el = gridRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setCarouselProgress(0);
      return;
    }
    setCarouselProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  }, []);

  const handleFilterChange = useCallback((cat: FilterCategory) => {
    setActiveFilter(cat);
    setCarouselProgress(0);
    if (gridRef.current) {
      gridRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, []);

  const showBoxes = activeFilter === 'all' || activeFilter === 'packaging';
  const showTrays = activeFilter === 'all' || activeFilter === 'trays';
  const showCrates = activeFilter === 'all' || activeFilter === 'packaging';
  const showSheets = activeFilter === 'all' || activeFilter === 'site';
  const showDisplays = activeFilter === 'all' || activeFilter === 'site';

  const cardMotion = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 as const },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="products-showcase" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>The complete PP packaging lineup.</h2>
          <p className={styles.subheading}>
            Custom-sized for your loads, washdowns, and lanes.
          </p>
        </div>

        <div className={styles.responsiveDeck}>
          {/* 12-Column Desktop Bento Grid / Mobile 84vw Peek Carousel */}
          <div ref={gridRef} onScroll={handleCarouselScroll} className={styles.bentoGrid}>
          {/* Bento 1: PP Corrugated Boxes */}
          {showBoxes && (
            <motion.div
              {...cardMotion(0)}
              className={`${styles.bentoWrap} ${activeFilter === 'all' ? styles.span7 : styles.span6}`}
            >
              <Link
                href="/products/pp-corrugated-boxes"
                onMouseMove={handleCardPointerMove}
                className={`${styles.bentoCard} ${styles.bentoSky}`}
              >
                <div className={styles.cardTopRow}>
                  <div className={styles.cardCopy}>
                    <h3 className={styles.productName}>PP Corrugated Boxes</h3>
                    <p className={styles.description}>
                      Waterproof multi-trip boxes built for 50+ factory trips.
                    </p>
                  </div>
                  <span className={styles.arrowCircle} aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={2} />
                  </span>
                </div>

                <div className={styles.heroBentoStage}>
                  <div className={styles.liveMetricsStack}>
                    <div className={`${styles.floatingTagPill} ${styles.ambientFloat}`}>
                      <TrendingUp size={13} strokeWidth={2.4} aria-hidden="true" />
                      <span>50+ return cycles</span>
                    </div>

                    <div className={styles.darkSparkCard}>
                      <div className={styles.sparkHeaderRow}>
                        <span className={styles.sparkMeta}>Cost Reduction Rate</span>
                        <span className={styles.liveTipBadge}>Live ROI</span>
                      </div>
                      <div className={styles.sparkMain}>
                        <span className={styles.sparkArrow}>↓</span>
                        <span className={styles.sparkNum}>84%</span>
                        <svg viewBox="0 0 96 34" fill="none" className={styles.sparkSvg} aria-hidden="true">
                          <path
                            d="M2 28 C18 28, 22 14, 38 18 C52 21, 60 6, 74 11 C84 15, 88 5, 92 4 L92 34 L2 34 Z"
                            fill="rgba(16, 185, 129, 0.25)"
                          />
                          <path
                            d="M2 28 C18 28, 22 14, 38 18 C52 21, 60 6, 74 11 C84 15, 88 5, 92 4"
                            stroke="#10B981"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            className={styles.sparkLinePath}
                          />
                          <circle cx="92" cy="4" r="3" fill="#34D399" />
                          <circle cx="92" cy="4" r="3" stroke="#34D399" strokeWidth="1.5" className={styles.sonarCircle} />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className={styles.heroProductWrap}>
                    <div className={styles.productHaloSky} aria-hidden="true" />
                    <Image
                      src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417748/polyveda/products/prod-box.png"
                      alt="PP Corrugated Boxes"
                      width={310}
                      height={260}
                      className={styles.heroProductImg}
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Bento 2: Custom PP Trays (Lush Mint Gradient + Capability Chips + Real Tray Image) */}
          {showTrays && (
            <motion.div
              {...cardMotion(0.06)}
              className={`${styles.bentoWrap} ${activeFilter === 'all' ? styles.span5 : styles.span12}`}
            >
              <Link
                href="/products/custom-pp-trays"
                onMouseMove={handleCardPointerMove}
                className={`${styles.bentoCard} ${styles.bentoMint}`}
              >
                <div className={styles.cardTopRow}>
                  <div className={styles.cardCopy}>
                    <h3 className={styles.productName}>Custom PP Trays</h3>
                    <p className={styles.description}>
                      CNC-cut cavities keeping parts clean and static-safe.
                    </p>
                  </div>
                  <span className={`${styles.arrowCircle} ${styles.arrowCircleDark}`} aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={2} />
                  </span>
                </div>

                <div className={styles.trayStage}>
                  <div className={styles.gatewayMatrix}>
                    {trayTiles.map((tile) => {
                      const TileIcon = tile.icon;
                      return (
                        <div
                          key={tile.label}
                          className={`${styles.gatewayTile} ${tile.active ? styles.gatewayTileActive : ''}`}
                        >
                          <TileIcon size={13} strokeWidth={2} aria-hidden="true" />
                          <span>{tile.label}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className={styles.trayProductWrap}>
                    <div className={styles.productHaloMint} aria-hidden="true" />
                    <Image
                      src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417750/polyveda/products/prod-tray.png"
                      alt="Custom PP Trays"
                      width={240}
                      height={180}
                      className={styles.trayProductImg}
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Bento 3: PP Trunks & Crates */}
          {showCrates && (
            <motion.div
              {...cardMotion(0.1)}
              className={`${styles.bentoWrap} ${activeFilter === 'all' ? styles.span4 : styles.span6}`}
            >
              <Link
                href="/products/pp-trunks-crates"
                onMouseMove={handleCardPointerMove}
                className={`${styles.bentoCard} ${styles.bentoRose}`}
              >
                <div className={styles.cardTopRow}>
                  <div className={styles.cardCopy}>
                    <h3 className={styles.productName}>PP Trunks &amp; Crates</h3>
                    <p className={styles.description}>
                      Collapsible crates with lids and foam padding.
                    </p>
                  </div>
                  <span className={styles.arrowCircle} aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={2} />
                  </span>
                </div>

                <div className={styles.compactStage}>
                  <div className={styles.miniWhiteSheet}>
                    <div className={styles.sheetTop}>
                      <span>Crate State</span>
                      <span className={styles.sheetBadge}>500+ kg</span>
                    </div>
                    <div className={styles.sheetRowDark}>
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={crateFolded ? 'folded' : 'open'}
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.25 }}
                          className={styles.liveRowText}
                        >
                          {crateFolded ? 'Collapsed · 75% less space' : 'Loaded · 600×400mm open'}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                    <div className={styles.sheetRowLight}>Locking lid &amp; grip</div>
                  </div>
                  <div className={styles.compactImgWrap}>
                    <div className={styles.productHaloSoft} aria-hidden="true" />
                    <Image
                      src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417752/polyveda/products/prod-crate.png"
                      alt="PP Trunks & Crates"
                      width={190}
                      height={160}
                      className={styles.compactImg}
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Bento 4: Floor Protection Sheets */}
          {showSheets && (
            <motion.div
              {...cardMotion(0.14)}
              className={`${styles.bentoWrap} ${activeFilter === 'all' ? styles.span4 : styles.span6}`}
            >
              <Link
                href="/products/floor-protection-sheets"
                onMouseMove={handleCardPointerMove}
                className={`${styles.bentoCard} ${styles.bentoLime}`}
              >
                <div className={styles.cardTopRow}>
                  <div className={styles.cardCopy}>
                    <h3 className={styles.productName}>Floor Protection Sheets</h3>
                    <p className={styles.description}>
                      Impact protection for marble, tile, and hardwood.
                    </p>
                  </div>
                  <span className={styles.arrowCircle} aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={2} />
                  </span>
                </div>

                <div className={styles.compactStage}>
                  <div className={styles.miniWhiteSheet}>
                    <div className={styles.sheetTop}>
                      <span>Guard</span>
                      <span className={styles.sheetBadgeGreen}>Reusable</span>
                    </div>
                    <div className={styles.sheetRowLight}>Impact proof</div>
                    <div className={styles.sheetRowLight}>Paint &amp; spill sealed</div>
                  </div>
                  <div className={styles.compactImgWrap}>
                    <div className={styles.productHaloSoft} aria-hidden="true" />
                    <Image
                      src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417754/polyveda/products/prod-floor-sheet.png"
                      alt="Floor Protection Sheets"
                      width={190}
                      height={160}
                      className={styles.compactImg}
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Bento 5: Signage & Retail Displays */}
          {showDisplays && (
            <motion.div
              {...cardMotion(0.18)}
              className={`${styles.bentoWrap} ${activeFilter === 'all' ? styles.span4 : styles.span6}`}
            >
              <Link
                href="/products/signage-retail-displays"
                onMouseMove={handleCardPointerMove}
                className={`${styles.bentoCard} ${styles.bentoLavender}`}
              >
                <div className={styles.cardTopRow}>
                  <div className={styles.cardCopy}>
                    <h3 className={styles.productName}>Signage &amp; Displays</h3>
                    <p className={styles.description}>
                      Weatherproof printed PP boards and POS stands.
                    </p>
                  </div>
                  <span className={styles.arrowCircle} aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={2} />
                  </span>
                </div>

                <div className={styles.compactStage}>
                  <div className={styles.miniWhiteSheet}>
                    <div className={styles.sheetTop}>
                      <span>Print</span>
                      <span className={styles.sheetBadgeBlue}>Outdoor UV</span>
                    </div>
                    <div className={styles.sheetRowLight}>Screen &amp; digital</div>
                    <div className={styles.sheetRowLight}>Custom die-cut</div>
                  </div>
                  <div className={styles.compactImgWrap}>
                    <div className={styles.productHaloSoft} aria-hidden="true" />
                    <Image
                      src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417755/polyveda/products/prod-display.png"
                      alt="Signage & Retail Displays"
                      width={190}
                      height={160}
                      className={styles.compactImg}
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}
        </div>

        {/* Mobile Carousel Progress Bar + Swipe Hint */}
        <div className={styles.mobileCarouselMeta}>
          <div className={styles.mobileProgressTrack}>
            <div
              className={styles.mobileProgressFill}
              style={{ transform: `scaleX(${0.22 + carouselProgress * 0.78})` }}
            />
          </div>
          <span className={styles.mobileSwipeHint}>Swipe →</span>
        </div>

        {/* Golden Gate Liquid Glass Switcher (sits TOP on mobile, BOTTOM on desktop) */}
        <div className={styles.switcherBarWrap}>
          <div className={styles.switcherBar} role="tablist" aria-label="Filter Polyveda products">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.switcherTab} ${isActive ? styles.switcherTabActive : ''}`}
                  onClick={() => handleFilterChange(tab.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProductFilterPill"
                      className={styles.activeTabPillBg}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className={styles.switcherLabel}>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        </div>

        <div className={styles.ctaRow}>
          <Link href="/products" className={styles.ctaButton}>
            <span>Explore Full Catalogue</span>
            <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
