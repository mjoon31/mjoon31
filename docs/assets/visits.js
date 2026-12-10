(async () => {
  const api = document.currentScript.dataset.api;
  if (!api || (location.origin !== 'https://mjoon31.github.io')) return;
  const panel = document.querySelector('#visit-counts');
  if (panel) window.addEventListener('hashchange', () => {
    if (location.hash === '#owner' || location.hash === '#logout') location.reload();
  });
  const keys = { id: 'portfolio.visitor', session: 'portfolio.owner' };
  const url = new URL(location.href);
  const ownerEntry = panel && url.hash === '#owner';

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
    if (sessionStorage.getItem(reviewKey) && !ownerEntry && url.hash !== '#logout') return;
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
      const parent = window.opener;
      if (!parent) return;
      const ticket = await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => { window.removeEventListener('message', receive); reject(Error()); }, 15000);
        function receive(event) {
          if (event.origin !== api || event.source !== parent || !/^[a-f0-9]{64}$/.test(event.data?.ticket)) return;
          window.removeEventListener('message', receive);
          clearTimeout(timeout);
          resolve(event.data.ticket);
        }
        window.addEventListener('message', receive);
        parent.postMessage('portfolio-ready', api);
      });
      const login = await send('/login', { ticket });
      if (!login.ok) throw Error();
      localStorage.setItem(keys.session, (await login.json()).session);
      parent.postMessage('portfolio-linked', api);
      window.opener = null;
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
    if (ownerEntry) alert('본인 인증을 완료하지 못했습니다. GitHub 계정을 확인해 주세요.');
  }
})();
