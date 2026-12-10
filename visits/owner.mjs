const host = 'https://mjoon31-visits.mjoon31-website.workers.dev';
const callback = host + '/callback';
const site = 'https://mjoon31.github.io/mjoon31/';
const cookieName = '__Host-portfolio';
const headers = {
  'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY'
};
const encode = async value => {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return btoa(String.fromCharCode(...new Uint8Array(hash))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/, '');
};
const random = () => (crypto.randomUUID() + crypto.randomUUID()).replaceAll('-', '');
function page(content, script = '', status = 200) {
  const nonce = random();
  return new Response(`<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>김명준 | 포트폴리오 방문 통계</title>
<style>body{background:#222831;color:#eee;font:16px/1.75 system-ui;max-width:32rem;margin:14vh auto;padding:24px}h1{font-size:1.5rem}a,button{display:inline-block;border:0;background:#70e1e5;color:#132024;border-radius:8px;padding:12px 20px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer}</style>
<main><h1>김명준 | 포트폴리오 방문 통계</h1>${content}</main>
<script nonce="${nonce}">${script}</script></html>`, { status, headers: { ...headers,
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Security-Policy': "default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"
  }});
}
const failure = () => page('<p>소유자 인증을 완료하지 못했습니다. mjoon31 계정인지 확인해 주세요.</p><a href="/owner">다시 시작</a>', '', 403);
export async function ownerPage(request, env, identify, now) {
  const url = new URL(request.url);
  if (url.origin !== host) return failure();
  if (url.pathname === '/owner') {
    if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) return failure();
    const verifier = random();
    const login = new URL('https://github.com/login/oauth/authorize');
    login.search = new URLSearchParams({ client_id: env.GITHUB_CLIENT_ID, redirect_uri: callback,
      state: await encode('state:'+verifier), code_challenge: await encode(verifier), code_challenge_method: 'S256' });
    const response = page('<p>mjoon31 계정 전용입니다. GitHub에서 계정을 확인한 뒤 이 브라우저를 방문 집계에서 제외합니다.</p><a href="'+login.href.replaceAll('&','&amp;')+'">GitHub에서 계정 확인</a>');
    response.headers.set('Set-Cookie', cookieName+'='+verifier+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=600');
    return response;
  }
  if (url.pathname !== '/callback') return new Response(null,{status:404,headers});
  const verifier = request.headers.get('Cookie')?.match(/(?:^|;\s*)__Host-portfolio=([a-f0-9]{64})(?:;|$)/)?.[1];
  const code = url.searchParams.get('code');
  const issuer = url.searchParams.get('iss');
  if (!verifier || !code || (issuer && issuer !== 'https://github.com/login/oauth') ||
      url.searchParams.get('state') !== await encode('state:'+verifier)) return failure();
  if (await identify(env,code,verifier,callback) !== 220141146) return failure();
  const ticket = random();
  await env.DB.prepare('DELETE FROM owner_links WHERE expires <= ?').bind(now).run();
  await env.DB.prepare('INSERT INTO owner_links (hash,expires) VALUES (?,?)').bind(await encode(ticket),now+120000).run();
  const response = page('<p id="status">인증했습니다. 2분 안에 아래 버튼을 눌러 이 브라우저를 연결하세요.</p><button>포트폴리오 열기</button>', `
    history.replaceState(null,'','/owner');
    const button=document.querySelector('button');
    const statusText=document.querySelector('#status');
    let child;
    button.onclick=()=>{child=window.open('${site}#owner','_blank'); if(!child)statusText.textContent='새 탭을 열 수 없습니다.'};
    window.addEventListener('message', event=>{
      if(!child || event.source!==child || event.origin!=='${new URL(site).origin}')return;
      if(event.data==='portfolio-ready')child.postMessage({ticket:'${ticket}'},event.origin);
      if(event.data==='portfolio-linked'){button.remove(); statusText.textContent='연결했습니다. 이 탭을 닫아도 됩니다.';child=null}
    });
  `);
  response.headers.set('Set-Cookie', cookieName+'=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0');
  return response;
}
export async function redeem(db,ticket,now) {
  if(typeof ticket !== 'string'||!/^[a-f0-9]{64}$/.test(ticket))return false;
  return !!await db.prepare('DELETE FROM owner_links WHERE hash=? AND expires>? RETURNING expires').bind(await encode(ticket),now).first();
}
