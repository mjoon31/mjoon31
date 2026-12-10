(async () => {
  const api = document.currentScript.dataset.api;
  if (!api || (api !== '/visits' && location.origin !== 'https://mjoon31.github.io')) return;
  const panel = document.querySelector('#visit-counts');
  if (panel) window.addEventListener('hashchange', () => {
    if (location.hash === '#owner' || location.hash === '#logout') location.reload();
  });
  const keys = { id: 'portfolio.visitor', session: 'portfolio.owner', oauth: 'portfolio.oauth' };
  const url = new URL(location.href);
  const ownerEntry = panel && url.hash === '#owner';
  const callback = panel && url.searchParams.has('state') && (url.searchParams.has('code') || url.searchParams.has('error'));

  function clearAddress() {
    history.replaceState(null, '', location.pathname);
  }

  try {
    // Keep review navigation out of the production counter for this tab only.
    const reviewKey = 'portfolio.review';
    if (url.searchParams.get('review') === 'codex') {
      sessionStorage.setItem(reviewKey, '1');
      url.searchParams.delete('review');
      history.replaceState(null, '', url.href);
    }
    if (sessionStorage.getItem(reviewKey) && !ownerEntry && !callback && url.hash !== '#logout') return;
    let id = localStorage.getItem(keys.id);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(keys.id, id);
    }

    async function send(path, fields = {}, session) {
      const headers = { 'Content-Type': 'application/json' };
      if (session) headers.Authorization = 'Bearer ' + session;
      return fetch(api + path, {
        method: 'POST', headers, body: JSON.stringify({ id, ...fields }),
        credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: true
      });
    }

    if (ownerEntry) {
      clearAddress();
      const state = crypto.randomUUID();
      const verifier = (crypto.randomUUID() + crypto.randomUUID()).replaceAll('-', '');
      const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
      const challenge = btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
      sessionStorage.setItem(keys.oauth, JSON.stringify({ state, verifier }));
      const start = await send('/start', { state, challenge });
      if (!start.ok) throw Error();
      location.replace((await start.json()).url);
      return;
    }

    if (callback) {
      clearAddress();
      const pending = JSON.parse(sessionStorage.getItem(keys.oauth) || 'null');
      sessionStorage.removeItem(keys.oauth);
      if (!pending || pending.state !== url.searchParams.get('state')) return;
      const login = await send('/login', { code: url.searchParams.get('code'), verifier: pending.verifier });
      if (!login.ok) throw Error();
      localStorage.setItem(keys.session, (await login.json()).session);
    }

    const session = localStorage.getItem(keys.session);
    if (panel && url.hash === '#logout') {
      clearAddress();
      localStorage.removeItem(keys.session);
      if (session) await send('/logout', {}, session);
      return;
    }
    if (!session) {
      if (navigator.webdriver) return;
      if (!document.prerendering) await send('/visit');
      else document.addEventListener('prerenderingchange', () => send('/visit'), { once: true });
      return;
    }
    if (!panel) return;

    const hide = () => { panel.hidden = true; panel.replaceChildren(); };
    async function refresh() {
      if (document.hidden || localStorage.getItem(keys.session) !== session) return hide();
      const response = await send('/stats', {}, session);
      if (!response.ok) {
        if (response.status === 401 || response.status === 403) localStorage.removeItem(keys.session);
        return hide();
      }
      const counts = await response.json();
      if (document.hidden || localStorage.getItem(keys.session) !== session) return hide();
      const value = number => {
        const element = document.createElement('strong');
        element.textContent = number.toLocaleString('en-US');
        return element;
      };
      panel.replaceChildren('Today ', value(counts.today), ' / Total ', value(counts.total));
      panel.hidden = false;
    }
    const update = () => refresh().catch(hide);
    window.addEventListener('storage', event => { if (!event.key || event.key === keys.session) hide(); });
    window.addEventListener('pagehide', hide);
    window.addEventListener('pageshow', event => { if (event.persisted) update(); });
    document.addEventListener('visibilitychange', update);
    setInterval(update, 60000);
    await refresh();
  } catch {
    if (ownerEntry || callback) alert('본인 인증을 완료하지 못했습니다. GitHub 계정을 확인해 주세요.');
  }
})();
