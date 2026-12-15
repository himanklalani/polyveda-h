import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  verifyPasscode,
} from '@/lib/adminAuth';

export async function POST(request: Request) {
  try {
    const { passcode } = await request.json();
    const valid = await verifyPasscode(String(passcode || ''));

    if (!valid) {
      return NextResponse.json(
        {
          error: process.env.ADMIN_PASSCODE
            ? 'Incorrect passcode.'
            : 'ADMIN_PASSCODE is not configured on this server.',
        },
        { status: 401 }
      );
    }

    const token = await createAdminSessionToken();
    if (!token) {
      return NextResponse.json({ error: 'Server auth not configured.' }, { status: 503 });
    }

    const res = NextResponse.json({ success: true });
    res.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 12,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
