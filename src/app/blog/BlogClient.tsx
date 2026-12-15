'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { handlePointerSheen } from '@/lib/pointerSheen';
import styles from './page.module.css';

export interface BlogPostItem {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  content?: string;
  coverImage?: string;
  createdAt: string | Date;
}

const CATEGORIES = ['All', 'Logistics', 'Engineering', 'Sustainability'];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 },
  }),
};

function estimateReadTime(post: BlogPostItem): string {
  const source = post.content ? post.content.replace(/<[^>]*>?/gm, '') : post.excerpt;
  const words = source.split(/\s+/).filter(Boolean).length;
  return `${Math.max(2, Math.ceil(words / 200))} min read`;
}

function formatDate(dateVal: string | Date): string {
  return new Date(dateVal).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function BlogClient({ posts }: { posts: BlogPostItem[] }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const shouldReduceMotion = Boolean(useReducedMotion());

  const featured = activeCategory === 'All' && posts.length > 0 ? posts[0] : null;
  const listPool = featured
    ? posts.filter((p) => p.slug !== featured.slug)
    : activeCategory === 'All'
    ? posts
    : posts.filter((p) => p.category === activeCategory);

  const countFor = (cat: string) =>
    cat === 'All' ? posts.length : posts.filter((p) => p.category === cat).length;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Polyveda Packaging Notes',
    publisher: { '@type': 'Organization', name: 'Polyveda', url: 'https://polyveda.com' },
  };

  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerGrid}>
            <div className={styles.headerCopy}>
              <h1 className={styles.title}>
                Notes from the factory floor.
              </h1>
              <p className={styles.subtitle}>
                Clear comparisons on reusable box economics, waterproof sheet grades, and shipping container builds.
              </p>
            </div>

            <div className={styles.headerStats}>
              <div className={styles.headerStatItem}>
                <span className={styles.headerStatVal}>{posts.length}</span>
                <span className={styles.headerStatLabel}>Published field notes</span>
              </div>
              <div className={styles.headerStatItem}>
                <span className={styles.headerStatVal}>2mm to 20mm</span>
                <span className={styles.headerStatLabel}>Twin-wall sheet range</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Fixed-Position Category Filter + Article Grid */}
      <section className={styles.listSection}>
        <div className={styles.container}>
          <div className={styles.tabBar} role="tablist" aria-label="Filter articles by topic">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.tabBtn} ${isActive ? styles.tabBtnActive : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{cat}</span>
                  <span className={styles.tabCount}>{countFor(cat)}</span>
                  {isActive && (
                    <motion.span
                      layoutId="blogTabUnderline"
                      className={styles.tabUnderline}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {featured && (
            <Link
              href={`/blog/${featured.slug}`}
              className={styles.featuredCard}
              style={{ marginBottom: '32px' }}
              onPointerMove={handlePointerSheen}
            >
              <div className={styles.featuredContent}>
                <div className={styles.metaLine}>
                  <span className={styles.metaCategory}>{featured.category}</span>
                  <span className={styles.metaDot} aria-hidden="true">/</span>
                  <span className={styles.metaDate}>{formatDate(featured.createdAt)}</span>
                  <span className={styles.metaDot} aria-hidden="true">/</span>
                  <span className={styles.metaRead}>{estimateReadTime(featured)}</span>
                </div>
                <h2 className={styles.featuredTitle}>{featured.title}</h2>
                <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
                <span className={styles.readMore}>
                  <span>Read note</span>
                  <ArrowRight size={16} strokeWidth={2} />
                </span>
              </div>

              {featured.coverImage && (
                <div className={styles.featuredImage}>
                  <Image
                    src={featured.coverImage}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 900px) 100vw, 48vw"
                    className={styles.coverPhoto}
                  />
                </div>
              )}
            </Link>
          )}

          {listPool.length === 0 ? (
            <p style={{ color: '#52525b', fontSize: '15px', padding: '24px 0' }}>
              No published notes in this topic yet. Check back soon or browse All articles.
            </p>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={styles.grid}
              >
                {listPool.map((post, i) => (
                  <motion.article
                    key={post.slug}
                    variants={shouldReduceMotion ? undefined : cardVariants}
                    initial={shouldReduceMotion ? false : 'hidden'}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    custom={i}
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className={styles.card}
                      onPointerMove={handlePointerSheen}
                    >
                      {post.coverImage && (
                        <div className={styles.cardImage}>
                          <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 46vw"
                            className={styles.coverPhoto}
                          />
                        </div>
                      )}
                      <div className={styles.cardContent}>
                        <div className={styles.metaLine}>
                          <span className={styles.metaCategory}>{post.category}</span>
                          <span className={styles.metaDot} aria-hidden="true">/</span>
                          <span className={styles.metaDate}>{formatDate(post.createdAt)}</span>
                          <span className={styles.metaDot} aria-hidden="true">/</span>
                          <span className={styles.metaRead}>{estimateReadTime(post)}</span>
                        </div>
                        <h2 className={styles.postTitle}>{post.title}</h2>
                        <p className={styles.excerpt}>{post.excerpt}</p>
                        <span className={styles.readMore}>
                          <span>Read note</span>
                          <ArrowRight size={15} strokeWidth={2} />
                        </span>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>
    </div>
  );
}
