'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Car, ShoppingCart, Cpu, ShieldPlus, HardHat, Briefcase, LucideIcon } from 'lucide-react';
import { industriesData } from '@/data/industries';
import { handlePointerSheen } from '@/lib/pointerSheen';
import styles from './Industries.module.css';

const ICON_BY_SLUG: Record<string, LucideIcon> = {
  automotive: Car,
  ecommerce: ShoppingCart,
  electronics: Cpu,
  healthcare: ShieldPlus,
  construction: HardHat,
  logistics: Briefcase,
};

const INDUSTRIES = industriesData.map((sector) => ({
  id: sector.slug,
  slug: sector.slug,
  icon: ICON_BY_SLUG[sector.slug] || Briefcase,
  title: sector.name,
  headline: sector.subheadline,
  body1: sector.body1,
  body2: sector.body2,
  stat: sector.stat,
  statLabel: sector.statLabel,
  image: sector.image,
  imageAlt: sector.imageAlt,
}));

export default function IndustriesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroGridBackground} />
        <div className={styles.container}>
          <motion.h1
            className={styles.heroTitle}
            initial={false}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            Reusable packaging<br />by industry.
          </motion.h1>

          <motion.p
            className={styles.heroSub}
            initial={false}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            Twin-wall polypropylene adapts across factory floors, chilled rooms, electronics benches, and active construction sites because cardboard breaks wherever weight, water, or reuse enter the picture.
          </motion.p>

          <nav className={styles.sectorJumpRow} aria-label="Sector directory">
            {INDUSTRIES.map((ind) => (
              <Link key={ind.id} href={`/industries/${ind.slug}`} className={styles.sectorJumpPill}>
                {ind.title}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* Sticky Scroll Section */}
      <section className={styles.stickySection} ref={containerRef}>
        <div className={styles.stickyContainer}>
          {/* Left: Sticky Image Container */}
          <div className={styles.imageColumn}>
            <div className={styles.imageSticky}>
              {INDUSTRIES.map((ind, index) => {
                const segmentSize = 1 / INDUSTRIES.length;
                const start = segmentSize * index;
                const end = segmentSize * (index + 1);
                const fade = 0.05;
                let input, output;

                if (index === 0) {
                  input = [0, end - fade, end];
                  output = [1, 1, 0];
                } else if (index === INDUSTRIES.length - 1) {
                  input = [start - fade, start, 1];
                  output = [0, 1, 1];
                } else {
                  input = [start - fade, start, end - fade, end];
                  output = [0, 1, 1, 0];
                }

                // eslint-disable-next-line react-hooks/rules-of-hooks
                const opacity = useTransform(scrollYProgress, input, output);
                // eslint-disable-next-line react-hooks/rules-of-hooks
                const scale = useTransform(scrollYProgress, [start, end], [1, 1.05]);

                return (
                  <motion.div
                    key={`img-${ind.id}`}
                    className={styles.imageWrapper}
                    data-cutout={ind.image.endsWith('.png') ? 'true' : undefined}
                    style={{ opacity, scale }}
                  >
                    <div className={styles.imageOverlay} />
                    <Image
                      src={ind.image}
                      alt={ind.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className={styles.industryImage}
                    />
                    <span className={styles.imageTagBadge}>{ind.title}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Scrolling Content Blocks */}
          <div className={styles.contentColumn}>
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              const isCutout = ind.image.endsWith('.png');
              return (
                <div key={ind.id} id={ind.id} className={styles.contentBlock}>
                  <div className={styles.blockInner} onPointerMove={handlePointerSheen}>
                    <div
                      className={styles.mobileImageWrapper}
                      data-cutout={isCutout ? 'true' : undefined}
                    >
                      <Image
                        src={ind.image}
                        alt={ind.title}
                        fill
                        sizes="100vw"
                        className={styles.industryImage}
                      />
                    </div>
                    <div className={styles.blockHeader}>
                      <div className={styles.blockTitleWrap}>
                        <Icon className={styles.blockIcon} size={24} strokeWidth={1.5} />
                        <h2 className={styles.blockTitle}>{ind.title}</h2>
                      </div>
                    </div>

                    <h3 className={styles.blockHeadline}>{ind.headline}</h3>

                    <p className={styles.blockBody}>{ind.body1}</p>
                    <p className={styles.blockBody}>{ind.body2}</p>

                    <div className={styles.statBox}>
                      <span className={styles.statVal}>{ind.stat}</span>
                      <span className={styles.statLabel}>{ind.statLabel}</span>
                    </div>

                    <Link href={`/industries/${ind.slug}`} className={styles.sectorDetailLink}>
                      Explore {ind.title} packaging specs →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2 className={styles.ctaHeading}>Planning a different application?</h2>
          <p className={styles.ctaSub}>
            Tell us what you pack and how far it travels. We will recommend the right sheet thickness and container build.
          </p>
          <Link href="/contact?intent=trial" className={styles.ctaBtn}>
            Request a Custom Sample
          </Link>
        </div>
      </section>
    </div>
  );
}
