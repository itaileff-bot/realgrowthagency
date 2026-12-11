import test from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import {
  PITCH_COOKIE_TTL_SECONDS,
  checkCredential,
  constantTimeEqual,
  hashCredential,
  pitchCookieName,
  readPitchEnv,
  signPitchCookie,
  verifyPitchCookie,
} from '../src/lib/pitchAccess';
import { middleware } from '../src/middleware';
import robots from '../src/app/robots';
import sitemap from '../src/app/sitemap';
import halkin from '../src/content/pitches/halkin';
import { WORK, workById } from '../src/lib/portfolio';

const SECRET = 'test-secret-'.padEnd(40, 'x');

async function configure() {
  const access = {
    halkin: {
      token: await hashCredential(SECRET, 'token', 'halkin', 'good-token'),
      passphrase: await hashCredential(SECRET, 'passphrase', 'halkin', 'good-pass'),
    },
  };
  process.env.PITCH_COOKIE_SECRET = SECRET;
  process.env.PITCH_ACCESS_JSON = JSON.stringify(access);
  return readPitchEnv().env!;
}

test('pitch env: missing or malformed values lock everything and name the problem', () => {
  assert.equal(readPitchEnv({}).ok, false);
  assert.equal(readPitchEnv({ PITCH_COOKIE_SECRET: 'short', PITCH_ACCESS_JSON: '{}' }).ok, false);
  const bad = readPitchEnv({ PITCH_COOKIE_SECRET: SECRET, PITCH_ACCESS_JSON: '{"halkin":{"token":"x","passphrase":"y"}}' });
  assert.equal(bad.ok, false);
  assert.match(bad.problems.join(' '), /halkin/);
  assert.equal(readPitchEnv({ PITCH_COOKIE_SECRET: SECRET, PITCH_ACCESS_JSON: 'not json' }).ok, false);
});

test('credentials: right token and passphrase pass, wrong or other-slug values fail', async () => {
  const env = await configure();
  assert.equal(await checkCredential(env, 'token', 'halkin', 'good-token'), true);
  assert.equal(await checkCredential(env, 'passphrase', 'halkin', 'good-pass'), true);
  assert.equal(await checkCredential(env, 'passphrase', 'halkin', '  Good-PASS '), true, 'passphrase ignores case and spaces');
  assert.equal(await checkCredential(env, 'token', 'halkin', 'GOOD-TOKEN'), false, 'token stays exact');
  assert.equal(await checkCredential(env, 'token', 'halkin', 'good-pass'), false, 'kinds are not interchangeable');
  assert.equal(await checkCredential(env, 'token', 'halkin', 'nope'), false);
  assert.equal(await checkCredential(env, 'token', 'other', 'good-token'), false, 'unknown slug');
  assert.equal(await checkCredential(env, 'token', 'halkin', ''), false);
  assert.equal(await checkCredential(env, 'token', 'halkin', 'x'.repeat(500)), false);
  assert.equal(constantTimeEqual('abc', 'abc'), true);
  assert.equal(constantTimeEqual('abc', 'abd'), false);
  assert.equal(constantTimeEqual('abc', 'ab'), false);
});

test('cookie: valid, tampered, other slug, expired', async () => {
  const now = 1_800_000_000_000;
  const cookie = await signPitchCookie(SECRET, 'halkin', now);
  assert.equal(await verifyPitchCookie(SECRET, 'halkin', cookie, now + 1000), true);
  assert.equal(await verifyPitchCookie(SECRET, 'halkin', cookie.replace(/.$/, (c) => (c === 'a' ? 'b' : 'a')), now), false, 'tampered');
  assert.equal(await verifyPitchCookie(SECRET, 'other', cookie, now), false, 'other slug');
  assert.equal(await verifyPitchCookie('another-secret'.padEnd(40, 'y'), 'halkin', cookie, now), false, 'other secret');
  assert.equal(await verifyPitchCookie(SECRET, 'halkin', cookie, now + (PITCH_COOKIE_TTL_SECONDS + 5) * 1000), false, 'expired');
  assert.equal(await verifyPitchCookie(SECRET, 'halkin', undefined, now), false);
  assert.equal(await verifyPitchCookie(SECRET, 'halkin', 'a.b.c', now), false);
});

test('middleware: good token sets an HttpOnly cookie and redirects to a clean URL', async () => {
  await configure();
  const response = await middleware(new NextRequest('https://www.realgrowthagency.com/for/halkin?token=good-token&utm=x'));
  assert.equal(response.status, 302);
  assert.equal(response.headers.get('location'), 'https://www.realgrowthagency.com/for/halkin?utm=x');
  const cookie = response.headers.get('set-cookie') ?? '';
  assert.match(cookie, new RegExp(`^${pitchCookieName('halkin')}=`));
  assert.match(cookie, /HttpOnly/i);
  assert.match(cookie, /SameSite=lax/i);
  assert.match(response.headers.get('cache-control') ?? '', /private, no-store/);
  assert.match(response.headers.get('x-robots-tag') ?? '', /noindex/);
});

test('middleware: wrong token is stripped with no cookie; headers still private', async () => {
  await configure();
  const response = await middleware(new NextRequest('https://www.realgrowthagency.com/for/halkin?token=wrong'));
  assert.equal(response.status, 302);
  assert.equal(response.headers.get('location'), 'https://www.realgrowthagency.com/for/halkin');
  assert.equal(response.headers.get('set-cookie'), null);
  assert.match(response.headers.get('x-robots-tag') ?? '', /nofollow/);
});

test('middleware: plain pitch and API requests pass through marked private and noindex', async () => {
  await configure();
  for (const path of ['/for/halkin', '/api/pitch/enquiry']) {
    const response = await middleware(new NextRequest(`https://www.realgrowthagency.com${path}`));
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('cache-control') ?? '', /no-store/, path);
    assert.match(response.headers.get('x-robots-tag') ?? '', /noindex/, path);
    assert.equal(response.headers.get('referrer-policy'), 'no-referrer', path);
  }
});

test('discovery: /for is out of the sitemap and disallowed for every crawler', () => {
  assert.equal(sitemap().some((entry) => entry.url.includes('/for/')), false);
  const rules = robots().rules;
  const list = Array.isArray(rules) ? rules : [rules];
  assert.ok(list.length >= 2);
  for (const rule of list) assert.ok([rule.disallow].flat().includes('/for/'), `rule for ${String(rule.userAgent)}`);
});

test('halkin content: structure the brief requires', () => {
  assert.equal(halkin.leadSource, 'pitch-halkin');
  assert.equal(halkin.demo.defaultId, 'controller-or-cfo');
  assert.equal(halkin.demo.questions.length, 3);
  assert.ok(halkin.demo.questions.some((q) => q.id === halkin.demo.defaultId));
  assert.deepEqual(halkin.build.stages.map((s) => s.name), ['Assess', 'Enhance', 'Elevate']);
  assert.equal(halkin.discovery.calendar.length, 4);
  assert.equal(halkin.discovery.backend.length, 5);
  assert.equal(halkin.discovery.posts.length, 2);
  assert.equal(halkin.process.timeline.length, 5);
  assert.equal(halkin.process.investmentLabel, 'Tailored proposal');
  assert.ok(halkin.findings.cards.filter((c) => c.lead).length >= 3);
  for (const card of halkin.findings.cards) assert.ok(card.sources.length > 0, card.id);
  assert.doesNotMatch(JSON.stringify(halkin), /\$\s?\d/, 'no public prices');
});

test('portfolio: stable ids resolve for all six pitch references', () => {
  assert.equal(new Set(WORK.map((w) => w.id)).size, WORK.length);
  for (const id of halkin.work.ids) assert.ok(workById(id), id);
  assert.equal(halkin.work.ids.length, 6);
});
