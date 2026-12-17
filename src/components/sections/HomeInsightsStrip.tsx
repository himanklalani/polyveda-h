'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { editorialBlogPosts } from '@/data/blogPosts';
import { handlePointerSheen } from '@/lib/pointerSheen';
import styles from './HomeInsightsStrip.module.css';

const RESOURCE_LINKS = [
  {
    href: '/quality',
    title: 'Strength & Batch Testing',
    note: 'Load, drop, and seam checks',
  },
  {
    href: '/sustainability',
    title: 'Material Reuse & Recycling',
    note: 'Retired boxes ground back into sheet',
  },
  {
    href: '/about',
    title: 'About Polyveda',
    note: 'Extrusion and CNC facility in Mumbai',
  },
  {
    href: '/blog',
    title: 'All Field Notes',
    note: 'Route cost and engineering articles',
  },
];

export function HomeInsightsStrip() {
  const featuredGuides = editorialBlogPosts.slice(0, 3);

  return (
    <section className={styles.section} aria-labelledby="home-guides-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerCopy}>
            <h2 id="home-guides-heading" className={styles.heading}>
              Engineering guides &amp; route cost notes
            </h2>
            <p className={styles.subtitle}>
              Practical notes on box lifespan, heat-sealed seams, static-safe trays, and empty return freight.
            </p>
          </div>
          <Link href="/blog" className={styles.allLink}>
            <span>View all articles</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.grid}>
          {featuredGuides.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={styles.card}
              onPointerMove={handlePointerSheen}
            >
              <div className={styles.mediaWrap}>
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={styles.cardImage}
                />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{post.title}</h3>
                <p className={styles.cardExcerpt}>{post.excerpt}</p>
                <div className={styles.cardFooter}>
                  <span className={styles.categoryText}>{post.category}</span>
                  <span className={styles.readMore}>
                    Read guide
                    <ArrowRight size={14} className={styles.readMoreArrow} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <nav className={styles.resourceBar} aria-label="Technical and plant resources">
          {RESOURCE_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className={styles.resourceLink}>
              <span className={styles.resourceCopy}>
                <span className={styles.resourceTitle}>{item.title}</span>
                <span className={styles.resourceNote}>{item.note}</span>
              </span>
              <ArrowRight size={16} className={styles.resourceIcon} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
