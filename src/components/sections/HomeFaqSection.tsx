'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import styles from './HomeFaqSection.module.css';

interface FaqItem {
  question: string;
  answer: string;
}

const HOME_FAQS: FaqItem[] = [
  {
    question: 'What is the minimum order quantity, and can we test a sample first?',
    answer:
      'Production runs start at 50+ units per box or tray size. Before placing a bulk order, you can request a custom trial box sized to your components so your floor team can check stacking, fit, and handling on live pallets.',
  },
  {
    question: 'How many factory trips do PP corrugated boxes last compared to cardboard?',
    answer:
      'On closed supplier-to-plant routes, twin-wall polypropylene boxes typically complete 50+ factory trips before replacement, while single-use cardboard cartons wear out in one to three damp or heavy loads. Heat-sealed seams stay rigid without loose staples or crushed corners.',
  },
  {
    question: 'How much return freight space do collapsible PP boxes save?',
    answer:
      'Collapsible PP boxes and bulk trunks fold flat after unloading, cutting empty return volume by up to 75%. Four folded containers fit inside the footprint of one open crate, lowering empty backhaul charges and warehouse floor space.',
  },
  {
    question: 'Can polypropylene trays handle washdowns, oils, and cold storage?',
    answer:
      'Yes. Twin-wall polypropylene stays stable between -20°C and +80°C and does not absorb water, cutting oils, or shop floor grease. Containers wipe or spray clean between shifts without fiber shedding or paper dust.',
  },
  {
    question: 'Do you manufacture static-safe PP dividers and trays for electronics?',
    answer:
      'Yes. We extrude carbon-loaded static-dissipative polypropylene in the 10^4 to 10^8 ohms surface resistance range and CNC-cut custom slot dividers, kitting trays, and totes for circuit boards and sub-assemblies.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export function HomeFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className={styles.section} aria-labelledby="home-faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className={styles.container}>
        <div className={styles.intro}>
          <h2 id="home-faq-heading" className={styles.heading}>
            Common questions before ordering
          </h2>
          <p className={styles.lead}>
            Clear answers on batch quantities, box lifespan, fold-flat return volume, and custom inserts.
          </p>
          <Link href="/contact?intent=trial" className={styles.trialLink}>
            <span>Request a custom trial box</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.faqList}>
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            const buttonId = `faq-btn-${idx}`;
            const panelId = `faq-panel-${idx}`;

            return (
              <div
                key={item.question}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
              >
                <h3 className={styles.questionHeading}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={styles.questionBtn}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown size={19} className={styles.chevron} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={styles.answerOuter}
                >
                  <div className={styles.answerInner}>
                    <p className={styles.answerText}>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
