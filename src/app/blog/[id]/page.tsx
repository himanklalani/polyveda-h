import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import styles from './Article.module.css';
import dbConnect from '@/lib/mongoose';
import { Post } from '@/models/Post';
import { editorialBlogPosts, type EditorialPost } from '@/data/blogPosts';
import { SITE_CONFIG, buildMetadata } from '@/data/siteConfig';
import { sanitizeRichHtml } from '@/lib/sanitizeHtml';

export function generateStaticParams() {
  return editorialBlogPosts.map((post) => ({
    id: post.slug,
  }));
}

async function resolveArticle(slug: string): Promise<{ post: EditorialPost; morePosts: EditorialPost[] } | null> {
  let dbPost: EditorialPost | null = null;
  let dbOthers: EditorialPost[] = [];

  try {
    await dbConnect();
    const rawPost = await Post.findOne({ slug, published: true }).lean();
    if (rawPost) {
      dbPost = JSON.parse(JSON.stringify(rawPost));
    }
    const rawOthers = await Post.find({ slug: { $ne: slug }, published: true })
      .sort({ createdAt: -1 })
      .limit(3)
      .lean();
    dbOthers = JSON.parse(JSON.stringify(rawOthers));
  } catch {
    // DB unavailable: fallback gracefully to curated local articles
  }

  const post = dbPost || editorialBlogPosts.find((p) => p.slug === slug) || null;
  if (!post) return null;

  const seen = new Set([post.slug, ...dbOthers.map((o) => o.slug)]);
  const morePosts = [
    ...dbOthers,
    ...editorialBlogPosts.filter((p) => !seen.has(p.slug)),
  ].slice(0, 3);

  return { post, morePosts };
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const resolved = await resolveArticle(id);
  if (!resolved) {
    return buildMetadata({
      title: 'Article Not Found | Polyveda',
      description: 'The requested article could not be found.',
      path: '/blog',
      noIndex: true,
    });
  }

  const { post } = resolved;
  return buildMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${id}`,
    image: post.coverImage || SITE_CONFIG.ogImage,
    type: 'article',
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const resolved = await resolveArticle(id);

  if (!resolved) {
    notFound();
  }

  const { post, morePosts } = resolved;
  const cleanHtml = sanitizeRichHtml(post.content);
  const articleUrl = `${SITE_CONFIG.baseUrl}/blog/${id}`;
  const articleImage = post.coverImage
    ? post.coverImage.startsWith('http')
      ? post.coverImage
      : `${SITE_CONFIG.baseUrl}${post.coverImage}`
    : `${SITE_CONFIG.baseUrl}${SITE_CONFIG.ogImage}`;

  const wordCount = post.content.replace(/<[^>]*>?/gm, '').split(/\s+/).filter(Boolean).length;
  const readTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      datePublished: post.createdAt,
      dateModified: post.updatedAt || post.createdAt,
      image: articleImage,
      mainEntityOfPage: articleUrl,
      author: {
        '@type': 'Organization',
        name: post.authorRole || 'Polyveda Packaging Team',
        url: `${SITE_CONFIG.baseUrl}/about`,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.baseUrl,
      },
      description: post.metaDescription,
      url: articleUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_CONFIG.baseUrl}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: articleUrl },
      ],
    },
  ];

  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Breadcrumb */}
      <div className={styles.breadcrumbContainer}>
        <div className={styles.container}>
          <nav aria-label="breadcrumb" className={styles.breadcrumb}>
            <Link href="/" className={styles.breadcrumbLink}>Home</Link>
            <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
            <Link href="/blog" className={styles.breadcrumbLink}>Blog</Link>
            <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
            <span className={styles.breadcrumbCurrent} aria-current="page">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <header className={styles.articleHeader}>
        <div className={styles.container}>
          <div className={styles.metaRow}>
            <span className={styles.dateLine}>
              {post.authorRole || 'Polyveda Packaging Team'} ·{' '}
              {new Date(post.updatedAt || post.createdAt).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}{' '}
              · {readTime}
            </span>
          </div>
          <h1 className={styles.articleTitle}>{post.title}</h1>
        </div>
      </header>

      {post.coverImage && (
        <div className={styles.coverImageContainer}>
          <div className={styles.coverImageWrapper}>
            <Image
              src={post.coverImage}
              alt={post.title}
              width={1200}
              height={750}
              priority
              sizes="(max-width: 780px) 100vw, 780px"
            />
          </div>
        </div>
      )}

      {/* Article Body */}
      <article className={styles.articleBody}>
        <div className={styles.container}>
          <div
            className={styles.prose}
            dangerouslySetInnerHTML={{ __html: cleanHtml }}
          />
        </div>
      </article>

      {/* More Articles */}
      {morePosts.length > 0 && (
        <section className={styles.moreSection}>
          <div className={styles.container}>
            <h2 className={styles.moreHeading}>More from Polyveda</h2>
            <div className={styles.moreGrid}>
              {morePosts.map((a) => (
                <Link key={a.slug} href={`/blog/${a.slug}`} className={styles.moreCard}>
                  <h3 className={styles.moreTitle}>{a.title}</h3>
                  <span className={styles.moreCta}>Read article →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
