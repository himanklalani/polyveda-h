export const ADMIN_COOKIE_NAME = 'polyveda_admin_session';

function getConfiguredPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function createAdminSessionToken(): Promise<string | null> {
  const passcode = getConfiguredPasscode();
  if (!passcode) return null;
  return sha256Hex(`polyveda-admin-v1:${passcode}`);
}

export async function verifyPasscode(submitted: string): Promise<boolean> {
  const expected = getConfiguredPasscode();
  if (!expected || !submitted) return false;
  const expectedHash = await sha256Hex(expected);
  const actualHash = await sha256Hex(submitted.trim());
  return expectedHash === actualHash;
}

export async function verifyAdminSessionCookie(cookieValue: string | undefined): Promise<boolean> {
  if (!cookieValue) return false;
  const expectedToken = await createAdminSessionToken();
  if (!expectedToken) return false;
  return cookieValue === expectedToken;
}

export function extractCookieFromHeader(cookieHeader: string | null, name: string): string | undefined {
  if (!cookieHeader) return undefined;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return undefined;
}
