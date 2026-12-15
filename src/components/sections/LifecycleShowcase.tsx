'use client';

import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { handlePointerSheen } from '@/lib/pointerSheen';
import { HeroLifecycleVisual } from './HeroLifecycleVisual';
import styles from './LifecycleShowcase.module.css';

interface LifecycleStage {
  id: string;
  num: string;
  shortLabel: string;
  label: string;
  spec: string;
  detail: string;
}

const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: 'extrude',
    num: '01',
    shortLabel: 'Extrude',
    label: 'Extrude Twin-Wall PP',
    spec: '2mm to 20mm',
    detail: 'Waterproof polypropylene sheet extruded with strong inner flutes.',
  },
  {
    id: 'fabricate',
    num: '02',
    shortLabel: 'Cut & Seal',
    label: 'CNC Cut & Heat Weld',
    spec: '±0.5mm Fit',
    detail: 'Exact part pockets and welded seams with no staples or loose paper dust.',
  },
  {
    id: 'circulate',
    num: '03',
    shortLabel: 'Transit',
    label: 'Repeat Factory Trips',
    spec: '50+ Trips',
    detail: 'Holds up across wet loading docks, cold storage, and automated shuttles.',
  },
  {
    id: 'recycle',
    num: '04',
    shortLabel: 'Recycle',
    label: 'Fold Flat & Regrind',
    spec: 'Up to 75% Less',
    detail: 'Folds flat to save truck space on empty return runs, then grinds into new sheets.',
  },
];

export function LifecycleShowcase() {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [isAutoPaused, setIsAutoPaused] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const currentStage = LIFECYCLE_STAGES[activeStage];

  // Autonomous stage cycle (5s) for passive exploration; pauses after manual tap
  useEffect(() => {
    if (shouldReduceMotion || isAutoPaused) return;
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % LIFECYCLE_STAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [shouldReduceMotion, isAutoPaused]);

  const handleStageSelect = (idx: number) => {
    setActiveStage(idx);
    setIsAutoPaused(true);
  };

  return (
    <section className={styles.section} aria-label="Product lifecycle engineering">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.copyCol}>
            <h2 className={styles.heading}>
              From extruded sheet to circular recycling.
            </h2>
            <p className={styles.sub}>
              Select any stage to see how a single PP box works from dispatch through reuse.
            </p>

            {/* Desktop Vertical Stage List */}
            <div className={styles.stageList} role="tablist" aria-label="Lifecycle stages">
              {LIFECYCLE_STAGES.map((stage, idx) => {
                const isActive = idx === activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.stageRowBtn} ${isActive ? styles.stageRowBtnActive : ''}`}
                    onClick={() => handleStageSelect(idx)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="lifecycleRowIndicator"
                        className={styles.stageRowBg}
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      />
                    )}
                    <span className={styles.stageRowNum}>{stage.num}</span>
                    <span className={styles.stageRowMeta}>
                      <span className={styles.stageRowTitle}>{stage.label}</span>
                      <span className={styles.stageRowDesc}>{stage.detail}</span>
                    </span>
                    <span className={styles.stageRowSpec}>{stage.spec}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.stageVisualWrap}>
            {/* Dark Obsidian CAD Blueprint Stage (Always visible immediately on mobile tap) */}
            <div className={styles.stageChamber} onPointerMove={handlePointerSheen}>
              <div className={styles.chamberHeader}>
                <div className={styles.chamberHeaderCopy}>
                  <span className={styles.chamberEyebrow}>Stage {currentStage.num} / 04</span>
                  <h3 className={styles.chamberTitle}>{currentStage.label}</h3>
                </div>
                <span className={styles.chamberSpec}>{currentStage.spec}</span>
              </div>

              <HeroLifecycleVisual stageIndex={activeStage} reduceMotion={shouldReduceMotion} />
            </div>

            {/* Mobile-Only Synchronized Horizontal Stage Pill Selector + Active Detail Card */}
            <div className={styles.mobileControls}>
              <div className={styles.mobileStagePillsScroll}>
                <div className={styles.mobileStagePills} role="tablist" aria-label="Lifecycle stage switcher">
                  {LIFECYCLE_STAGES.map((stage, idx) => {
                    const isActive = idx === activeStage;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`${styles.mobilePillBtn} ${isActive ? styles.mobilePillBtnActive : ''}`}
                        onClick={() => handleStageSelect(idx)}
                      >
                        <span className={styles.mobilePillNum}>{stage.num}</span>
                        <span>{stage.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.mobileActiveCard}>
                <div className={styles.mobileActiveHeader}>
                  <span className={styles.mobileActiveTitle}>{currentStage.label}</span>
                  <span className={styles.mobileActiveSpec}>{currentStage.spec}</span>
                </div>
                <p className={styles.mobileActiveDetail}>{currentStage.detail}</p>
                {!isAutoPaused && !shouldReduceMotion && (
                  <div className={styles.mobileAutoTrack} aria-hidden="true">
                    <div key={activeStage} className={styles.mobileAutoFill} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
