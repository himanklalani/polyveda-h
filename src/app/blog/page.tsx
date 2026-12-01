import type { Metadata } from 'next';
import BlogClient from './BlogClient';
import dbConnect from '@/lib/mongoose';
import { Post } from '@/models/Post';
import { editorialBlogPosts } from '@/data/blogPosts';

export const metadata: Metadata = {
  title: 'Engineering Insights & Blog | Polyveda',
  description:
    'Field notes on PP corrugated packaging, ultrasonic welding, ESD tray tolerances, and closed-loop factory logistics.',
  openGraph: {
    title: 'Engineering Insights & Blog | Polyveda',
    description:
      'Field notes on PP corrugated packaging, ultrasonic welding, ESD tray tolerances, and closed-loop factory logistics.',
    url: 'https://polyveda.com/blog',
  },
};

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  let dbPosts: typeof editorialBlogPosts = [];
  try {
    await dbConnect();
    const rawPosts = await Post.find({ published: true }).sort({ createdAt: -1 }).lean();
    dbPosts = JSON.parse(JSON.stringify(rawPosts));
  } catch (e) {
    console.warn('Using curated editorial blog posts (DB offline or unconfigured):', e);
  }

  // Merge DB posts first (allowing portal overrides by slug) with local editorial articles
  const seenSlugs = new Set(dbPosts.map((p) => p.slug));
  const mergedPosts = [
    ...dbPosts,
    ...editorialBlogPosts.filter((ep) => !seenSlugs.has(ep.slug)),
  ];

  return <BlogClient posts={mergedPosts} />;
}
