import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isBlastAuthorized } from '@/lib/blastAuth';

export async function GET(request: Request) {
  try {
    const auth = await isBlastAuthorized(request);
    if (!auth.authorized) {
      return NextResponse.json(
        { success: false, error: { code: 'FORBIDDEN', message: 'Blast terminal clearance required' } },
        { status: 403 }
      );
    }

    const enquiries = query(
      `SELECT e.*, p.full_name as professional_name
       FROM enquiries e
       JOIN professional_profiles p ON e.professional_id = p.id
       ORDER BY e.created_at DESC`
    );

    return NextResponse.json({
      success: true,
      data: {
        total: enquiries.length,
        enquiries,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: { code: 'SERVER_ERROR', message: error.message } },
      { status: 500 }
    );
  }
}
