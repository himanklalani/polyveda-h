import { industriesData, getIndustryBySlug } from '@/data/industries';
import { productsData } from '@/data/products';
import { SITE_CONFIG, buildMetadata } from '@/data/siteConfig';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import styles from './IndustryDetail.module.css';

export function generateStaticParams() {
  return industriesData.map((sector) => ({
    slug: sector.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sector = getIndustryBySlug(slug);

  if (!sector) {
    return buildMetadata({
      title: 'Industry Not Found | Polyveda',
      description: 'The requested industry page could not be found.',
      path: '/industries',
      noIndex: true,
    });
  }

  return buildMetadata({
    title: sector.metaTitle,
    description: sector.metaDescription,
    path: `/industries/${sector.slug}`,
    image: sector.image,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sector = getIndustryBySlug(slug);

  if (!sector) {
    notFound();
  }

  const recommended = productsData.filter((p) => sector.recommendedProducts.includes(p.slug));
  const otherSectors = industriesData.filter((s) => s.slug !== sector.slug);
  const sectorUrl = `${SITE_CONFIG.baseUrl}/industries/${sector.slug}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Industries', item: `${SITE_CONFIG.baseUrl}/industries` },
        { '@type': 'ListItem', position: 3, name: sector.name, item: sectorUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: sector.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className={styles.breadcrumbContainer}>
        <div className={styles.container}>
          <nav aria-label="breadcrumb" className={styles.breadcrumb}>
            <Link href="/" className={styles.breadcrumbLink}>Home</Link>
            <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
            <Link href="/industries" className={styles.breadcrumbLink}>Industries</Link>
            <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
            <span className={styles.breadcrumbCurrent} aria-current="page">{sector.name}</span>
          </nav>
        </div>
      </div>

      <section className={styles.heroSection}>
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.imageWrapper}>
              <Image
                src={sector.image}
                alt={sector.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className={styles.mainImage}
              />
            </div>

            <div className={styles.contentCol}>
              <h1 className={styles.title}>{sector.heroHeadline}</h1>
              <p className={styles.subheadline}>{sector.subheadline}</p>
              <div className={styles.divider} />
              <p className={styles.overview}>{sector.overview}</p>

              <div className={styles.statCallout}>
                <span className={styles.statVal}>{sector.stat}</span>
                <span className={styles.statLabel}>{sector.statLabel}</span>
              </div>

              <div className={styles.actionRow}>
                <Link href={`/contact?intent=trial&sector=${sector.slug}`} className={styles.primaryBtn}>
                  Request a Custom Trial Box
                </Link>
                <Link href="/capabilities" className={styles.secondaryBtn}>
                  See How We Build
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.detailsSection}>
        <div className={styles.container}>
          <div className={styles.detailsGrid}>
            <div className={styles.panelGreen}>
              <h2 className={styles.sectionHeading}>Floor Challenges Solved</h2>
              <ul className={styles.bulletList}>
                {sector.problemsSolved.map((point) => (
                  <li key={point} className={styles.bulletItem}>
                    <span className={styles.bulletDot} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.panelBlue}>
              <h2 className={styles.sectionHeading}>Typical Sector Specs</h2>
              <table className={styles.specTable}>
                <tbody>
                  {sector.specs.map((spec) => (
                    <tr key={spec.label}>
                      <td className={styles.specLabel}>{spec.label}</td>
                      <td className={styles.specValue}>{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.productsSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionHeading}>Recommended PP Packaging Builds</h2>
          <p className={styles.sectionLead}>
            Core reusable twin-wall polypropylene products used by {sector.shortTitle.toLowerCase()} teams.
          </p>
          <div className={styles.productGrid}>
            {recommended.map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}`} className={styles.productCard}>
                <h3 className={styles.productTitle}>{product.name}</h3>
                <p className={styles.productTagline}>{product.description}</p>
                <span className={styles.productCta}>View specifications →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.faqSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionHeading}>Questions from {sector.shortTitle} Buyers</h2>
          <div className={styles.faqGrid}>
            {sector.faqs.map((item) => (
              <article key={item.question} className={styles.faqCard}>
                <h3 className={styles.faqQuestion}>{item.question}</h3>
                <p className={styles.faqAnswer}>{item.answer}</p>
              </article>
            ))}
          </div>

          <div className={styles.otherSectors}>
            <h2 className={styles.sectionHeading}>Other Industries Served</h2>
            <nav aria-label="Other industries" className={styles.sectorLinks}>
              {otherSectors.map((other) => (
                <Link key={other.slug} href={`/industries/${other.slug}`} className={styles.sectorPill}>
                  {other.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>
    </div>
  );
}
