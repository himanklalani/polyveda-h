'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import styles from './Products.module.css';
import { productsData } from '@/data/products';
import { handlePointerSheen } from '@/lib/pointerSheen';

const TONE_CLASSES = ['bentoSky', 'bentoMint', 'bentoRose', 'bentoLime', 'bentoLavender'];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const shouldReduceMotion = Boolean(useReducedMotion());

  const categories = ['All', ...Array.from(new Set(productsData.map((p) => p.category)))];

  const filteredProducts =
    activeCategory === 'All'
      ? productsData
      : productsData.filter((p) => p.category === activeCategory);

  return (
    <main className={styles.page}>
      {/* ── Airy Hero ── */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <motion.h1
            className={styles.heroTitle}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            PP Corrugated Boxes, Trays<br />&amp; Reusable Packaging.
          </motion.h1>
          <motion.p
            className={styles.heroSub}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            From high-volume logistics and cleanroom environments to heavy construction and retail. Precision PP corrugated solutions engineered to outlast cardboard.
          </motion.p>

          {/* Golden Gate Filter Pill Switcher */}
          <div className={styles.filterWrap}>
            <div className={styles.filterBar} role="tablist" aria-label="Filter product categories">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.filterTab} ${isActive ? styles.filterTabActive : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="productsPageFilterPill"
                        className={styles.filterPillBg}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className={styles.filterLabel}>{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Vivid Studio Product Grid (Unique Scene Photography) ── */}
      <section className={styles.productsSection}>
        <div className={styles.gridContainer}>
          <div className={styles.productsGrid}>
            {filteredProducts.map((p, i) => {
              const spanClass =
                activeCategory === 'All'
                  ? i === 0
                    ? styles.span7
                    : i === 1
                    ? styles.span5
                    : styles.span4
                  : filteredProducts.length === 1
                  ? styles.span12
                  : styles.span6;

              const toneClass = styles[TONE_CLASSES[i % TONE_CLASSES.length]];

              return (
                <motion.div
                  key={p.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onPointerMove={handlePointerSheen}
                  className={`${styles.bentoWrap} ${spanClass}`}
                >
                  <Link href={`/products/${p.id}`} className={`${styles.productCard} ${toneClass}`}>
                    <div className={styles.cardHeader}>
                      <div className={styles.cardCopy}>
                        <span className={styles.categoryPill}>{p.category}</span>
                        <h2 className={styles.cardTitle}>{p.name}</h2>
                        <p className={styles.cardDesc}>{p.description}</p>
                      </div>
                      <span className={styles.arrowCircle} aria-hidden="true">
                        <ArrowUpRight size={16} strokeWidth={2} />
                      </span>
                    </div>

                    <div className={styles.metaRow}>
                      <div className={styles.taglineChip}>
                        <Check size={13} strokeWidth={2.5} className={styles.checkIcon} aria-hidden="true" />
                        <span>{p.tagline}</span>
                      </div>
                      <div className={styles.specList}>
                        {p.specs.slice(0, 2).map((sp) => (
                          <span key={sp.label} className={styles.specPill}>
                            {sp.value}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className={styles.photoFrame}>
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="(max-width: 720px) 100vw, (max-width: 1024px) 50vw, 45vw"
                        className={styles.productPhoto}
                      />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Related Industries ── */}
      <section className={styles.relatedSection}>
        <div className={styles.container}>
          <h2 className={styles.relatedHeading}>Industries we serve</h2>
          <p className={styles.relatedSub}>Our PP corrugated packaging is used across six major industrial sectors in India.</p>
          <div className={styles.relatedGrid}>
            <Link href="/industries#automotive" className={styles.relatedCard}>Automotive</Link>
            <Link href="/industries#electronics" className={styles.relatedCard}>Electronics &amp; Semiconductor</Link>
            <Link href="/industries#ecommerce" className={styles.relatedCard}>E-Commerce &amp; Retail</Link>
            <Link href="/industries#healthcare" className={styles.relatedCard}>Healthcare &amp; Pharma</Link>
            <Link href="/industries#construction" className={styles.relatedCard}>Construction</Link>
            <Link href="/industries#logistics" className={styles.relatedCard}>Business Logistics</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
