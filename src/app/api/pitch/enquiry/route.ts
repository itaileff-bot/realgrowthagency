import { randomUUID } from 'node:crypto';
import { FieldValue } from 'firebase-admin/firestore';
import { assertSameOrigin } from '@/lib/apiSecurity';
import { escapeHtml, notifyAddress, sendEmailDetailed } from '@/lib/email';
import { getAdminDb } from '@/lib/firebaseAdmin';
import { hasPitchAccess } from '@/lib/pitchGuard';
import { processEnquiry } from '@/lib/pitchEnquiry';
import { clientIp, enforcePublicRateLimit } from '@/lib/rateLimit';
import { loadPitch } from '@/content/pitches';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

function reply(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store' } });
}

/**
 * Enquiry from a private pitch. Saves the lead tagged with the pitch's source
 * (for example pitch-halkin) and emails the owner through SES. The caller must
 * hold the pitch access cookie, so the form is not open to the public. The
 * decisions live in lib/pitchEnquiry.ts; this route supplies the real services.
 */
export async function POST(request: Request) {
  const requestId = randomUUID();
  try {
    assertSameOrigin(request);
    if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
      return reply({ ok: false, error: 'Check your name, email and practice and try again.' }, 400);
    }
    if (Number(request.headers.get('content-length') || 0) > 4_000) {
      return reply({ ok: false, error: 'Check your name, email and practice and try again.' }, 400);
    }
    const body: unknown = await request.json().catch(() => null);
    const slug = typeof (body as { slug?: unknown } | null)?.slug === 'string' ? (body as { slug: string }).slug : '';
    if (!(await hasPitchAccess(slug))) return reply({ ok: false, error: 'This page is private.' }, 403);

    const result = await processEnquiry(body, loadPitch, {
      requestId,
      ip: clientIp(request),
      rateLimit: enforcePublicRateLimit,
      store: async (lead) => {
        await getAdminDb()
          .collection('leads')
          .add({ ...lead, createdAt: FieldValue.serverTimestamp() });
      },
      send: sendEmailDetailed,
      owner: notifyAddress,
      escapeHtml,
      log: console,
    });
    return reply(result.body, result.status);
  } catch (error) {
    const code = error instanceof Error ? error.message : '';
    if (code === 'ORIGIN_DENIED') return reply({ ok: false, error: 'Request origin denied.' }, 403);
    console.error('[pitch-enquiry] POST failed', { requestId, category: code || 'SERVER_ERROR' });
    return reply({ ok: false, error: 'Something went wrong. Please try again.', reference: requestId }, 500);
  }
}
