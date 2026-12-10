const ownerId = 220141146;
const site = 'https://mjoon31.github.io/mjoon31/';
const interval = 10 * 60 * 1000;
const sessionLifetime = 30 * 24 * 60 * 60 * 1000;
export const koreanDay = time => new Date(time + 9 * 3600000).toISOString().slice(0, 10);

async function digest(value) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return btoa(String.fromCharCode(...new Uint8Array(bytes)));
}

async function githubId(env, code, verifier) {
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) return null;
  const exchange = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: new URLSearchParams({
      client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET,
      redirect_uri: site, code, code_verifier: verifier
    })
  });
  if (!exchange.ok) return null;
  const token = (await exchange.json()).access_token;
  if (!token) return null;
  const profile = await fetch('https://api.github.com/user', {
    headers: { Authorization: 'Bearer ' + token, 'User-Agent': 'mjoon31-portfolio' }
  });
  return profile.ok ? (await profile.json()).id : null;
}

export async function handle(request, env, identify = githubId, now = Date.now()) {
  const origin = new URL(site).origin;
  const headers = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'private, no-store',
    'Vary': 'Origin'
  };
  const empty = status => new Response(null, { status, headers });
  const json = data => Response.json(data, { headers });
  if (request.headers.get('Origin') !== origin) return empty(403);
  if (request.method === 'OPTIONS') return empty(204);
  if (request.method !== 'POST' || request.headers.get('Content-Type') !== 'application/json') return empty(400);
  const body = await request.json().catch(() => null);
  if (typeof body?.id !== 'string' || !/^[a-f0-9-]{36}$/.test(body.id)) return empty(400);
  const id = await digest(body.id);
  const day = koreanDay(now);
  const path = new URL(request.url).pathname;
  const db = env.DB;
  if (path === '/start') {
    if (!env.GITHUB_CLIENT_ID) return empty(503);
    if (!/^[a-f0-9-]{36}$/.test(body.state) || !/^[A-Za-z0-9_-]{43}$/.test(body.challenge)) return empty(400);
    const login = new URL('https://github.com/login/oauth/authorize');
    login.search = new URLSearchParams({
      client_id: env.GITHUB_CLIENT_ID, redirect_uri: site, state: body.state,
      code_challenge: body.challenge, code_challenge_method: 'S256', scope: ''
    });
    return json({ url: login.href });
  }
  if (path === '/visit') {
    await db.prepare(`INSERT INTO visitors (id, last_at, day, today, total) VALUES (?, ?, ?, 1, 1)
      ON CONFLICT(id) DO UPDATE SET last_at = excluded.last_at, day = excluded.day,
        today = CASE WHEN visitors.day = excluded.day THEN visitors.today + 1 ELSE 1 END,
        total = visitors.total + 1
      WHERE visitors.excluded = 0 AND visitors.last_at <= excluded.last_at - ?`)
      .bind(id, now, day, interval).run();
    return empty(204);
  }
  if (path === '/login') {
    if (typeof body.code !== 'string' || !body.code || !/^[a-f0-9]{64}$/.test(body.verifier)) return empty(400);
    if (await identify(env, body.code, body.verifier) !== ownerId) return empty(403);
    const session = crypto.randomUUID() + crypto.randomUUID();
    // Remove previous counts for this browser in the same transaction as owner enrollment.
    await db.prepare(`INSERT INTO visitors (id, excluded, session_hash, expires) VALUES (?, 1, ?, ?)
      ON CONFLICT(id) DO UPDATE SET excluded = 1, today = 0, total = 0,
      session_hash = excluded.session_hash, expires = excluded.expires`)
      .bind(id, await digest(session), now + sessionLifetime).run();
    return json({ session });
  }
  const auth = request.headers.get('Authorization');
  if (!auth?.startsWith('Bearer ')) return empty(401);
  const hash = await digest(auth.slice(7));
  if (path === '/logout') {
    await db.prepare('UPDATE visitors SET session_hash = NULL, expires = NULL WHERE id = ? AND session_hash = ?')
      .bind(id, hash).run();
    return empty(204);
  }
  if (path !== '/stats') return empty(404);
  const counts = await db.prepare(`SELECT CASE WHEN t.day = ? THEN t.today ELSE 0 END AS today, t.total
    FROM totals t JOIN visitors v ON v.id = ?
    WHERE t.id = 1 AND v.excluded = 1 AND v.session_hash = ? AND v.expires > ?`)
    .bind(day, id, hash, now).first();
  return counts ? json(counts) : empty(403);
}

export default { fetch: (request, env) => handle(request, env) };
