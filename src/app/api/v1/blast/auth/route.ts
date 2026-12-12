import { NextResponse } from 'next/server';
import { queryOne } from '@/lib/db';
import { verifyPassword, generateTokens } from '@/lib/auth';
import { isBlastAuthorized, BLAST_MASTER_KEY } from '@/lib/blastAuth';
import { User } from '@/lib/types';
import { logAuditEvent } from '@/lib/audit';

export async function GET(request: Request) {
  const auth = await isBlastAuthorized(request);
  return NextResponse.json({
    success: true,
    authorized: auth.authorized,
    method: auth.method,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { key, email, password } = body;

    // Method 1: Blast Master Key verification
    if (key) {
      if (BLAST_MASTER_KEY && key.trim() === BLAST_MASTER_KEY) {
        logAuditEvent({
          actorId: 'blast_key_user',
          action: 'BLAST_TERMINAL_UNLOCKED',
          entityType: 'blast_terminal',
          entityId: 'terminal',
          details: { method: 'BLAST_MASTER_KEY' },
        });

        const response = NextResponse.json({
          success: true,
          method: 'BLAST_KEY',
          message: 'Blast terminal unlocked successfully.',
        });

        response.cookies.set('blast_session', BLAST_MASTER_KEY, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: 60 * 60 * 24 * 7, // 7 days
        });

        return response;
      }

      return NextResponse.json(
        { success: false, error: { code: 'INVALID_KEY', message: 'Invalid Blast Master Key.' } },
        { status: 401 }
      );
    }

    // Method 2: Admin credentials verification
    if (email && password) {
      const user = queryOne<User>('SELECT * FROM users WHERE email = ?', [email.toLowerCase().trim()]);
      if (!user) {
        return NextResponse.json(
          { success: false, error: { code: 'AUTH_FAILED', message: 'Invalid administrator credentials.' } },
          { status: 401 }
        );
      }

      const isValid = await verifyPassword(password, user.password_hash);
      if (!isValid) {
        return NextResponse.json(
          { success: false, error: { code: 'AUTH_FAILED', message: 'Invalid administrator credentials.' } },
          { status: 401 }
        );
      }

      if (user.role !== 'ADMIN') {
        return NextResponse.json(
          { success: false, error: { code: 'FORBIDDEN', message: 'This account does not have Blast administrative privileges.' } },
          { status: 403 }
        );
      }

      const { accessToken } = await generateTokens({
        id: user.id,
        email: user.email,
        role: user.role,
      });

      logAuditEvent({
        actorId: user.id,
        action: 'BLAST_ADMIN_LOGIN',
        entityType: 'users',
        entityId: user.id,
        details: { email: user.email },
      });

      const response = NextResponse.json({
        success: true,
        method: 'ADMIN_USER',
        user: { id: user.id, email: user.email, role: user.role },
      });

      response.cookies.set('auth_token', accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });

      response.cookies.set('blast_session', BLAST_MASTER_KEY, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });

      return response;
    }

    return NextResponse.json(
      { success: false, error: { code: 'BAD_REQUEST', message: 'Key or credentials required.' } },
      { status: 400 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: { code: 'SERVER_ERROR', message: err.message } },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({
    success: true,
    message: 'Blast terminal locked.',
  });

  response.cookies.set('blast_session', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });

  return response;
}
