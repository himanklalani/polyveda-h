import { productsData } from '@/data/products';
import { SITE_CONFIG, buildMetadata } from '@/data/siteConfig';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import styles from './ProductDetail.module.css';

// Generate static params for the products
export function generateStaticParams() {
  return productsData.map((product) => ({
    id: product.slug,
  }));
}

// Dynamic per-product SEO metadata
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const product = productsData.find((p) => p.slug === resolvedParams.id || p.id === resolvedParams.id);
  if (!product) {
    return buildMetadata({
      title: 'Product Not Found | Polyveda',
      description: 'The requested product could not be found.',
      path: '/products',
      noIndex: true,
    });
  }

  return buildMetadata({
    title: product.metaTitle,
    description: product.metaDescription,
    path: `/products/${product.slug}`,
    image: product.image,
  });
}

const INDUSTRY_NAMES: Record<string, string> = {
  automotive: 'Automotive',
  ecommerce: 'E-Commerce & Retail',
  electronics: 'Electronics & Semiconductor',
  healthcare: 'Healthcare & Pharma',
  construction: 'Construction',
  logistics: 'Business Logistics',
};

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = productsData.find((p) => p.slug === resolvedParams.id || p.id === resolvedParams.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = productsData.filter((p) => product.relatedProducts.includes(p.slug));
  const productUrl = `${SITE_CONFIG.baseUrl}/products/${product.slug}`;
  const productImage = product.image.startsWith('http') ? product.image : `${SITE_CONFIG.baseUrl}${product.image}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.metaDescription,
      image: productImage,
      sku: product.slug,
      category: product.category,
      url: productUrl,
      brand: {
        '@type': 'Brand',
        name: SITE_CONFIG.brandName,
      },
      material: 'Twin-Wall Polypropylene (PP)',
      manufacturer: {
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.baseUrl,
      },
      additionalProperty: product.specs.map((spec) => ({
        '@type': 'PropertyValue',
        name: spec.label,
        value: spec.value,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_CONFIG.baseUrl}/products` },
        { '@type': 'ListItem', position: 3, name: product.name, item: productUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: product.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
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

      {/* Breadcrumb Navigation */}
      <div className={styles.breadcrumbContainer}>
        <div className={styles.container}>
          <nav aria-label="breadcrumb" className={styles.breadcrumb}>
            <Link href="/" className={styles.breadcrumbLink}>Home</Link>
            <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
            <Link href="/products" className={styles.breadcrumbLink}>Products</Link>
            <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
            <span className={styles.breadcrumbCurrent} aria-current="page">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Hero */}
      <section className={styles.heroSection}>
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.imageCol}>
              <div className={styles.imageWrapper}>
                <div className={styles.hudOverlay} />
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={styles.mainImage}
                />
              </div>
            </div>

            <div className={styles.contentCol}>
              <h1 className={styles.title}>{product.name}</h1>
              <p className={styles.tagline}>{product.tagline}</p>

              <div className={styles.divider} />

              <p className={styles.longDesc}>{product.longDescription}</p>

              {product.industries.length > 0 && (
                <div className={styles.idealFor}>
                  <span className={styles.idealForLabel}>Ideal for:</span>
                  <div className={styles.idealForTags}>
                    {product.industries.map((ind) => (
                      <Link key={ind} href={`/industries/${ind}`} className={styles.industryTag}>
                        {INDUSTRY_NAMES[ind] || ind}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className={styles.actionRow}>
                <Link href={`/contact?product=${product.slug}`} className={styles.inquireBtn}>
                  Request a Quote
                </Link>
                <Link href="/capabilities" className={styles.capLink}>
                  How we make this →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className={styles.detailsSection}>
        <div className={styles.container}>
          <div className={styles.detailsGrid}>
            <div className={styles.specsWrapper}>
              <h2 className={styles.sectionHeading}>Specifications</h2>
              <table className={styles.specTable}>
                <tbody>
                  {product.specs.map((spec, i) => (
                    <tr key={i}>
                      <td className={styles.specLabel}>{spec.label}</td>
                      <td className={styles.specValue}>{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={styles.featuresWrapper}>
              <h2 className={styles.sectionHeading}>Key Features</h2>
              <ul className={styles.featureList}>
                {product.features.map((feature, i) => (
                  <li key={i} className={styles.featureItem}>
                    <div className={styles.bulletPoint} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Ordering & Buying Guide */}
          <div className={styles.buyingPanel}>
            <h2 className={styles.sectionHeading}>Ordering &amp; Customization</h2>
            <div className={styles.buyingGrid}>
              {product.buyingSpecs.map((item) => (
                <div key={item.label} className={styles.buyingItem}>
                  <span className={styles.buyingLabel}>{item.label}</span>
                  <span className={styles.buyingValue}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Product Questions */}
          <div className={styles.productFaqBlock}>
            <h2 className={styles.sectionHeading}>Common Questions About {product.name}</h2>
            <div className={styles.productFaqGrid}>
              {product.faqs.map((item) => (
                <article key={item.question} className={styles.productFaqCard}>
                  <h3 className={styles.productFaqQuestion}>{item.question}</h3>
                  <p className={styles.productFaqAnswer}>{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className={styles.relatedSection}>
          <div className={styles.container}>
            <h2 className={styles.relatedHeading}>Related Products</h2>
            <p className={styles.relatedSub}>Other reusable polypropylene solutions from Polyveda</p>
            <div className={styles.relatedGrid}>
              {relatedProducts.map((rp) => (
                <Link key={rp.slug} href={`/products/${rp.slug}`} className={styles.relatedCard}>
                  <h3 className={styles.relatedCardTitle}>{rp.name}</h3>
                  <p className={styles.relatedCardTagline}>{rp.tagline}</p>
                  <span className={styles.relatedCardCta}>View product →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
