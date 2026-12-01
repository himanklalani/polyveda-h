'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { handlePointerSheen } from '@/lib/pointerSheen';
import { HeroLifecycleVisual } from './HeroLifecycleVisual';
import styles from './LifecycleShowcase.module.css';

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

export function LifecycleShowcase() {
  const [activeStage, setActiveStage] = useState<number>(0);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const currentStage = LIFECYCLE_STAGES[activeStage];

  return (
    <section className={styles.section} aria-label="Product lifecycle engineering">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.copyCol}>
            <span className={styles.eyebrow}>Closed-Loop Process</span>
            <h2 className={styles.heading}>
              Four stages from extruded sheet to circular regrind.
            </h2>
            <p className={styles.sub}>
              Select any stage to inspect how our twin-wall polypropylene boards move through fabrication, plant shuttles, collapsed return freight, and end-of-life granulation.
            </p>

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
                    onClick={() => setActiveStage(idx)}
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

          <div className={styles.stageChamber} onPointerMove={handlePointerSheen}>
            <div className={styles.chamberHeader}>
              <div>
                <span className={styles.chamberEyebrow}>Stage {currentStage.num} / 04</span>
                <h3 className={styles.chamberTitle}>{currentStage.label}</h3>
              </div>
              <span className={styles.chamberSpec}>{currentStage.spec}</span>
            </div>

            <HeroLifecycleVisual stageIndex={activeStage} reduceMotion={shouldReduceMotion} />
          </div>
        </div>
      </div>
    </section>
  );
}
