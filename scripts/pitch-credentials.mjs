// Usage: PITCH_COOKIE_SECRET=<32+ chars> npm run pitch:credentials -- <slug>
// Generates a fresh access token and passphrase for a private pitch and prints:
//   - the plain token and passphrase, to share with the recipient (never commit them)
//   - the hashed entry to merge into PITCH_ACCESS_JSON in Vercel
// The hashing matches src/lib/pitchAccess.ts: hmac-sha256(secret, "<kind>:<slug>:<value>").
import { createHmac, randomBytes } from 'node:crypto';

const slug = process.argv[2] ?? '';
const secret = (process.env.PITCH_COOKIE_SECRET ?? '').trim();

if (!/^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/.test(slug)) {
  console.error('Give a slug of lowercase letters, digits and hyphens, e.g. halkin.');
  process.exit(1);
}
if (secret.length < 32) {
  console.error('Set PITCH_COOKIE_SECRET to the same 32+ character value used in Vercel.');
  process.exit(1);
}

const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
function readable(groups, size) {
  const bytes = randomBytes(groups * size);
  const chars = Array.from(bytes, (byte) => ALPHABET[byte % ALPHABET.length]);
  return Array.from({ length: groups }, (_, i) => chars.slice(i * size, (i + 1) * size).join('')).join('-');
}

const token = randomBytes(24).toString('base64url');
// Optional: choose your own short passphrase, e.g. `npm run pitch:credentials -- halkin halkinbp`.
// Passphrases are matched ignoring case and spaces, so store the normalised form.
const custom = (process.argv[3] ?? '').trim().toLowerCase();
if (process.argv[3] !== undefined && custom.length < 4) {
  console.error('A custom passphrase needs at least 4 characters.');
  process.exit(1);
}
const passphrase = custom || readable(3, 4);
const hash = (kind, value) => createHmac('sha256', secret).update(`${kind}:${slug}:${value}`).digest('hex');

console.log(`\nShare privately with the recipient:`);
console.log(`  token:      ${token}`);
console.log(`  passphrase: ${passphrase}`);
console.log(`  link:       https://www.realgrowthagency.com/for/${slug}?token=${token}`);
console.log(`\nMerge this entry into PITCH_ACCESS_JSON (keep other slugs):`);
console.log(JSON.stringify({ [slug]: { token: hash('token', token), passphrase: hash('passphrase', passphrase) } }));
