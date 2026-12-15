import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';
import {
  ADMIN_COOKIE_NAME,
  extractCookieFromHeader,
  verifyAdminSessionCookie,
} from '@/lib/adminAuth';

export async function POST(request: Request) {
  const token = extractCookieFromHeader(request.headers.get('cookie'), ADMIN_COOKIE_NAME);
  if (!(await verifyAdminSessionCookie(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('image') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadResult = await new Promise<{ secure_url: string; public_id: string }>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: 'polyveda_blog' },
        (error, result) => {
          if (error || !result) return reject(error || new Error('Upload failed'));
          resolve({ secure_url: result.secure_url, public_id: result.public_id });
        }
      );
      uploadStream.end(buffer);
    });

    const optimizedUrl = uploadResult.secure_url.replace('/upload/', '/upload/f_auto,q_auto/');
    return NextResponse.json({ url: optimizedUrl, public_id: uploadResult.public_id });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Upload failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
