// Loopback server only. This module is outside the Pages and Worker entry points.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { handle, koreanDay } from '../visits/worker.mjs';

export function localDb() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(readFileSync(new URL('../visits/schema.sql', import.meta.url), 'utf8'));
  return {
    prepare(sql) {
      const stmt = sqlite.prepare(sql);
      return { bind: (...params) => ({ run: () => stmt.run(...params), first: () => stmt.get(...params) }) };
    }
  };
}

export function createPreview(port, owner) {
  const env = { DB: localDb(), GITHUB_CLIENT_ID: 'preview' };
  const base = 'http://127.0.0.1:' + port;
  const challenges = new Map();
  env.DB.prepare('UPDATE totals SET day = ?, today = 10, total = 15').bind(koreanDay(Date.now())).run();
  function mockIdentity(env, code, verifier) {
    const challenge = challenges.get(code);
    challenges.delete(code);
    if (challenge !== createHash('sha256').update(verifier).digest('base64url')) return null;
    return owner ? 220141146 : 1;
  }
  return async (req, res) => {
    if (req.method !== 'POST' || req.headers.origin !== base || req.headers.host !== new URL(base).host) {
      res.writeHead(403).end();
      return;
    }
    let body = '';
    for await (const chunk of req) body += chunk;
    const headers = new Headers(req.headers);
    headers.set('Origin', 'https://mjoon31.github.io');
    const path = req.url.slice('/visits'.length);
    const response = await handle(new Request(base + path, { method: 'POST', headers, body }), env, mockIdentity);
    res.writeHead(response.status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    if (path === '/start' && response.ok) {
      const params = new URL((await response.json()).url).searchParams;
      const code = crypto.randomUUID();
      challenges.set(code, params.get('code_challenge'));
      const redirect = new URL('/mjoon31/', base);
      redirect.search = new URLSearchParams({ code, state: params.get('state') });
      res.end(JSON.stringify({url: redirect.href}));
    } else res.end(await response.text());
  };
}
