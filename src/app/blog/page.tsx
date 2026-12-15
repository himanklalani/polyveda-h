import type { Metadata } from 'next';
import BlogClient from './BlogClient';
import dbConnect from '@/lib/mongoose';
import { Post } from '@/models/Post';
import { editorialBlogPosts } from '@/data/blogPosts';
import { buildMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildMetadata({
  title: 'Factory Notes & Packaging Guides | Polyveda Blog',
  description:
    'Practical guides on replacing cardboard cartons, heat-sealing plastic boxes, keeping electronics safe, and saving space on empty return trucks.',
  path: '/blog',
});

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  let dbPosts: typeof editorialBlogPosts = [];
  try {
    const conn = await dbConnect();
    if (conn) {
      const rawPosts = await Post.find({ published: true }).sort({ createdAt: -1 }).lean();
      dbPosts = JSON.parse(JSON.stringify(rawPosts));
    }
  } catch (e) {
    console.warn('Using curated editorial blog posts (DB offline or unconfigured):', e);
  }

  const seenSlugs = new Set(dbPosts.map((p) => p.slug));
  const mergedPosts = [
    ...dbPosts,
    ...editorialBlogPosts.filter((ep) => !seenSlugs.has(ep.slug)),
  ];

  return <BlogClient posts={mergedPosts} />;
}
