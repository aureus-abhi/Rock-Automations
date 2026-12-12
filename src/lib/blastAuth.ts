import { getCurrentUser } from './auth';

export const BLAST_MASTER_KEY = process.env.BLAST_MASTER_KEY || '';

/**
 * Verifies whether the incoming request is authorized for the Blast Terminal.
 * Checks:
 * 1. An active user session with role === 'ADMIN'
 * 2. An 'x-blast-key' request header matching BLAST_MASTER_KEY
 * 3. A 'blast_session' cookie matching BLAST_MASTER_KEY
 */
export async function isBlastAuthorized(request: Request): Promise<{
  authorized: boolean;
  user?: any;
  method?: 'ADMIN_USER' | 'BLAST_KEY';
}> {
  if (BLAST_MASTER_KEY) {
    // 1. Check header
    const headerKey = request.headers.get('x-blast-key');
    if (headerKey && headerKey === BLAST_MASTER_KEY) {
      return { authorized: true, method: 'BLAST_KEY' };
    }

    // 2. Check cookie
    const cookieHeader = request.headers.get('cookie') || '';
    const match = cookieHeader.match(/blast_session=([^;]+)/);
    if (match && decodeURIComponent(match[1]) === BLAST_MASTER_KEY) {
      return { authorized: true, method: 'BLAST_KEY' };
    }
  }

  // 3. Check Admin User JWT
  try {
    const user = await getCurrentUser(request);
    if (user && user.role === 'ADMIN') {
      return { authorized: true, user, method: 'ADMIN_USER' };
    }
  } catch (err) {
    // ignore
  }

  return { authorized: false };
}
