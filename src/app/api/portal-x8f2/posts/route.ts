import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import dbConnect from '@/lib/mongoose';
import { Post } from '@/models/Post';
import {
  ADMIN_COOKIE_NAME,
  extractCookieFromHeader,
  verifyAdminSessionCookie,
} from '@/lib/adminAuth';
import slugify from 'slugify';

async function isAuthorizedRequest(request: Request): Promise<boolean> {
  const token = extractCookieFromHeader(request.headers.get('cookie'), ADMIN_COOKIE_NAME);
  return verifyAdminSessionCookie(token);
}

export async function GET(request: Request) {
  if (!(await isAuthorizedRequest(request))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const publishedOnly = searchParams.get('published') === 'true';
    const query = publishedOnly ? { published: true } : {};

    const posts = await Post.find(query).sort({ createdAt: -1 }).lean();
    return NextResponse.json(posts);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Database unavailable';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAuthorizedRequest(request))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();
    const body = await request.json();

    if (!body.slug && body.title) {
      body.slug = slugify(body.title, { lower: true, strict: true });
    }

    const newPost = await Post.create(body);
    revalidatePath('/blog');
    revalidatePath('/sitemap.xml');
    return NextResponse.json(newPost, { status: 201 });
  } catch (error: unknown) {
    const err = error as { code?: number; message?: string };
    if (err.code === 11000) {
      return NextResponse.json(
        { error: 'A post with this slug already exists. Choose a different title or edit the slug.' },
        { status: 400 }
      );
    }
    return NextResponse.json({ error: err.message || 'Unable to create post.' }, { status: 400 });
  }
}
