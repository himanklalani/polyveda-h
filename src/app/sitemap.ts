import type { MetadataRoute } from 'next';
import { productsData } from '@/data/products';
import { industriesData } from '@/data/industries';
import { editorialBlogPosts } from '@/data/blogPosts';
import { SITE_CONFIG } from '@/data/siteConfig';
import dbConnect from '@/lib/mongoose';
import { Post } from '@/models/Post';

const STATIC_LAST_MODIFIED = new Date('2026-12-17T00:00:00.000Z');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.baseUrl;

  const staticRoutes = [
    '',
    '/products',
    '/industries',
    '/capabilities',
    '/quality',
    '/sustainability',
    '/about',
    '/blog',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/cookies-policy',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : route === '/products' || route === '/industries' ? 0.9 : 0.8,
  }));

  const dynamicIndustryRoutes = industriesData.map((sector) => ({
    url: `${baseUrl}/industries/${sector.slug}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const dynamicProductRoutes = productsData.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  // Merge live DB posts with static editorial articles so sitemap never lists 404 slugs
  const seenSlugs = new Set<string>();
  const blogEntries: MetadataRoute.Sitemap = [];

  try {
    const conn = await dbConnect();
    if (conn) {
      const dbPosts = await Post.find({ published: true })
        .select('slug updatedAt createdAt')
        .lean<{ slug: string; updatedAt?: Date; createdAt?: Date }[]>();

      for (const post of dbPosts) {
        if (!post.slug || seenSlugs.has(post.slug)) continue;
        seenSlugs.add(post.slug);
        blogEntries.push({
          url: `${baseUrl}/blog/${post.slug}`,
          lastModified: new Date(post.updatedAt || post.createdAt || STATIC_LAST_MODIFIED),
          changeFrequency: 'monthly',
          priority: 0.65,
        });
      }
    }
  } catch {
    // Offline fallback uses curated editorial posts below
  }

  for (const post of editorialBlogPosts) {
    if (seenSlugs.has(post.slug)) continue;
    seenSlugs.add(post.slug);
    blogEntries.push({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.createdAt),
      changeFrequency: 'monthly',
      priority: 0.65,
    });
  }

  return [...staticRoutes, ...dynamicIndustryRoutes, ...dynamicProductRoutes, ...blogEntries];
}
