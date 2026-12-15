'use client';

import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import styles from './StatCounter.module.css';

interface StatCounterProps {
  value: string;
  label: string;
  note?: string;
}

export function StatCounter({ value, label, note }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref} className={`${styles.stat} ${isInView ? styles.visible : ''}`}>
      <span className={styles.value}>{value}</span>
      <span className={styles.label}>{label}</span>
      {note && <span className={styles.note}>{note}</span>}
    </div>
  );
}
