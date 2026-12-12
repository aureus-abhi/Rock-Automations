import { NextResponse } from 'next/server';
import { execute, query, queryOne } from '@/lib/db';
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

    const verifications = query(`
      SELECT vr.*, 
        p.full_name as professional_name, p.username as professional_username,
        p.title as professional_title, p.country as professional_country,
        u.email as professional_email
      FROM verification_requests vr
      JOIN professional_profiles p ON vr.professional_id = p.id
      JOIN users u ON p.user_id = u.id
      ORDER BY vr.created_at DESC
    `);

    return NextResponse.json({
      success: true,
      data: {
        total: verifications.length,
        verifications,
      },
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

    const { verificationId, status, reviewNotes } = await request.json();

    if (!verificationId || !status) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'Verification ID and status are required' } },
        { status: 400 }
      );
    }

    const existing = queryOne<{ id: string; professional_id: string }>(
      'SELECT id, professional_id FROM verification_requests WHERE id = ?',
      [verificationId]
    );

    if (!existing) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Verification request not found' } },
        { status: 404 }
      );
    }

    const now = new Date().toISOString();

    execute(
      `UPDATE verification_requests 
       SET status = ?, review_notes = ?, reviewed_at = ?, reviewer_id = ?
       WHERE id = ?`,
      [status, reviewNotes || `Decision: ${status}`, now, auth.user?.id || 'blast_terminal', verificationId]
    );

    execute(
      `UPDATE professional_profiles 
       SET verification_status = ?, updated_at = ?
       WHERE id = ?`,
      [status, now, existing.professional_id]
    );

    logAuditEvent({
      actorId: auth.user?.id || 'blast_terminal',
      action: status === 'VERIFIED' ? 'VERIFICATION_APPROVED' : 'VERIFICATION_REJECTED',
      entityType: 'verification_requests',
      entityId: verificationId,
      details: { status, reviewNotes },
    });

    return NextResponse.json({
      success: true,
      message: `Verification ${status.toLowerCase()} successfully`,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: { code: 'SERVER_ERROR', message: error.message } },
      { status: 500 }
    );
  }
}
