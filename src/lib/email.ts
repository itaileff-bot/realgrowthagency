import 'server-only';
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';
import { checkOfferEnv } from './offerEnv';

let client: SESv2Client | null = null;

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
}

/**
 * Sends one email through AWS SES. Returns false without sending when SES is
 * not configured, so callers can treat email as best effort. Throws on an
 * SES failure; callers log it and carry on.
 */
export async function sendEmail(message: { to: string; subject: string; text: string; html?: string }): Promise<boolean> {
  return (await sendEmailDetailed(message)).sent;
}

/**
 * Same as sendEmail, but also returns the SES MessageId so callers can log
 * the provider's acceptance. SES accepting a message is not proof of delivery.
 */
export async function sendEmailDetailed(message: {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}): Promise<{ sent: boolean; messageId?: string }> {
  if (!checkOfferEnv().ses) return { sent: false };
  if (!client) {
    client = new SESv2Client({
      region: process.env.AWS_SES_REGION!.trim(),
      credentials: {
        accessKeyId: process.env.AWS_SES_ACCESS_KEY_ID!.trim(),
        secretAccessKey: process.env.AWS_SES_SECRET_ACCESS_KEY!.trim(),
      },
    });
  }
  const result = await client.send(
    new SendEmailCommand({
      FromEmailAddress: process.env.SES_FROM_EMAIL!.trim(),
      Destination: { ToAddresses: [message.to] },
      ...(message.replyTo ? { ReplyToAddresses: [message.replyTo] } : {}),
      Content: {
        Simple: {
          Subject: { Data: message.subject, Charset: 'UTF-8' },
          Body: {
            Text: { Data: message.text, Charset: 'UTF-8' },
            ...(message.html ? { Html: { Data: message.html, Charset: 'UTF-8' } } : {}),
          },
        },
      },
    }),
  );
  return { sent: true, messageId: result.MessageId };
}

/** Where owner notifications go. Falls back to the first configured owner. */
export function notifyAddress(): string | null {
  const explicit = process.env.LEAD_NOTIFY_EMAIL?.trim();
  if (explicit) return explicit;
  const owner = (process.env.ADMIN_OWNER_EMAILS || '').split(',')[0]?.trim();
  return owner || null;
}
