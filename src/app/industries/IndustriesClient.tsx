'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Car, ShoppingCart, Cpu, ShieldPlus, HardHat, Briefcase } from 'lucide-react';
import { handlePointerSheen } from '@/lib/pointerSheen';
import styles from './Industries.module.css';

const INDUSTRIES = [
  {
    id: 'automotive',
    icon: Car,
    title: 'Automotive',
    headline: 'Keep heavy metal assemblies safe between vendor plants and assembly lines.',
    body1:
      'Engine mounts, gearboxes, and precision brackets are heavy and awkwardly shaped. Cardboard cartons crush under pallet stacks and soak up moisture that puts bare metal at risk of rust.',
    body2:
      'Our heavy-duty PP crates stack safely without sagging. Paired with CNC-cut dividers and foam inserts, they keep every machined part separated and scratch-free.',
    stat: '50+ trips',
    statLabel: 'Typical multi-trip service life per container',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417740/polyveda/industries/automotive.jpg',
  },
  {
    id: 'ecommerce',
    icon: ShoppingCart,
    title: 'E-Commerce & Retail',
    headline: 'Faster order picking with foldable warehouse totes.',
    body1:
      'Cardboard storage bins sag quickly on busy packing belts and leave paper dust across shelves. Every wasted square foot of return space adds hidden freight cost.',
    body2:
      'Our fold-flat PP totes collapse quickly after unloading to save up to 75% of storage space and glide cleanly across warehouse rollers and racking.',
    stat: 'Up to 75%',
    statLabel: 'Space saved when empty containers fold flat',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417742/polyveda/industries/ecommerce.jpg',
  },
  {
    id: 'electronics',
    icon: Cpu,
    title: 'Electronics & Semiconductor',
    headline: 'Static-safe, dust-free trays for sensitive circuit boards.',
    body1:
      'Cardboard boxes shed loose paper fibers that foul assembly benches, while standard plastic trays can build static charges that harm circuit boards and sensors.',
    body2:
      'Our carbon-blended static-safe PP bins and slotted trays drain static charge smoothly. Heat-sealed borders keep open flutes closed so zero paper dust reaches your components.',
    stat: '10^4 to 10^8 Ω',
    statLabel: 'Tested surface resistance range for static-safe sheets',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417756/polyveda/products/pp-trays.jpg',
  },
  {
    id: 'healthcare',
    icon: ShieldPlus,
    title: 'Healthcare & Pharma',
    headline: 'Washable cold-room containers that do not crack when chilled.',
    body1:
      'Rigid brittle plastics split in deep freezers, while paperboard absorbs condensation moisture and softens inside cold trucks.',
    body2:
      'Polyveda polypropylene stays tough from -20°C to +80°C. Containers tolerate damp cold storage and routine washdowns without flaking, peeling, or warping.',
    stat: '-20°C to +80°C',
    statLabel: 'Working temperature range across cold and wash zones',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417744/polyveda/industries/healthcare.jpg',
  },
  {
    id: 'construction',
    icon: HardHat,
    title: 'Construction',
    headline: 'Guard finished marble, tile, and hardwood during fit-outs.',
    body1:
      'Scaffolding feet, ladder legs, paint tins, and dropped hand tools scratch brand-new stone and wood flooring weeks before project handover.',
    body2:
      'Our fluted PP floor protection sheets absorb knocks, block wet paint and grout spills, and trim easily with a utility knife so teams reuse them across multiple sites.',
    stat: '0 marks',
    statLabel: 'Non-staining protection tested on marble, tile, and hardwood',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417746/polyveda/industries/construction.jpg',
  },
  {
    id: 'logistics',
    icon: Briefcase,
    title: 'Business Logistics',
    headline: 'Replace weekly carton purchases with one reusable fleet.',
    body1:
      'The real drain is buying new disposable cardboard every single week and baling torn cartons at the dock.',
    body2:
      'Switching repeat hub-and-spoke routes to foldable PP crates reduces packaging spend by up to 84% over 50 trips and supports printed barcodes for clean box tracking.',
    stat: 'Up to 84%',
    statLabel: 'Cost savings modeled across 50 factory trips',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417758/polyveda/products/pp-trunks.jpg',
  },
];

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
            initial={{ opacity: 0, y: 48 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 70, damping: 16, delay: 0.14 }}
          >
            Six sectors.<br />Built for repeat use.
          </motion.h1>

          <motion.p
            className={styles.heroSub}
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 70, damping: 16, delay: 0.28 }}
          >
            Twin-wall polypropylene adapts across factory floors, chilled rooms, electronics benches, and active construction sites because cardboard breaks wherever weight, water, or reuse enter the picture.
          </motion.p>

          <nav className={styles.sectorJumpRow} aria-label="Sector directory">
            {INDUSTRIES.map((ind) => (
              <a key={ind.id} href={`#${ind.id}`} className={styles.sectorJumpPill}>
                {ind.title}
              </a>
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
