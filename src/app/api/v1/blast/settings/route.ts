import { NextResponse } from 'next/server';
import { execute, query } from '@/lib/db';
import { isBlastAuthorized } from '@/lib/blastAuth';
import { logAuditEvent } from '@/lib/audit';

export async function GET(request: Request) {
  try {
    const auth = await isBlastAuthorized(request);
    if (!auth.authorized) {
      return NextResponse.json(
        { success: false, error: { code: 'FORBIDDEN', message: 'Blast terminal clearance required' } },
        { status: 403 }
      );
    }

    const settings = query<{ key: string; value: string; description: string; updated_at: string }>(
      'SELECT * FROM system_settings ORDER BY key ASC'
    );

    return NextResponse.json({
      success: true,
      data: { settings },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: { code: 'SERVER_ERROR', message: error.message } },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const auth = await isBlastAuthorized(request);
    if (!auth.authorized) {
      return NextResponse.json(
        { success: false, error: { code: 'FORBIDDEN', message: 'Blast terminal clearance required' } },
        { status: 403 }
      );
    }

    const { settings } = await request.json();

    if (!settings || typeof settings !== 'object') {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'Settings payload must be an object' } },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();

    for (const [key, val] of Object.entries(settings)) {
      execute(
        `UPDATE system_settings SET value = ?, updated_at = ? WHERE key = ?`,
        [String(val), now, key]
      );
    }

    logAuditEvent({
      actorId: auth.user?.id || 'blast_terminal',
      action: 'BLAST_SETTINGS_UPDATE',
      entityType: 'system_settings',
      entityId: 'global',
      details: settings,
    });

    return NextResponse.json({
      success: true,
      message: 'Platform settings saved successfully',
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: { code: 'SERVER_ERROR', message: error.message } },
      { status: 500 }
    );
  }
}
