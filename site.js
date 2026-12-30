(() => {
  const c = window.PRIMAL || {}, ua = navigator.userAgent;
  const phone = /Android|iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const safe = u => typeof u === 'string' && u.startsWith('https://');

  const enable = (key, label) => document.querySelectorAll(`[data-get="${key}"]`).forEach(el => {
    const a = document.createElement('a');
    a.className = el.className.replace('is-off', '').trim();
    a.href = c[key].url; a.textContent = label; a.rel = 'noopener';
    el.replaceWith(a);
  });
  if (safe(c.account?.url)) enable('account', 'Create account');
  if (safe(c.launcher?.url)) {
    enable('launcher', 'Download launcher');
    document.querySelector('[data-facts]').textContent = [c.launcher.version && `Version ${c.launcher.version}`, c.launcher.size].filter(Boolean).join(', ');
  }
  document.querySelector('[data-server]').textContent = c.server || '';
  if (phone) document.querySelector('.on-phone').classList.add('show');
})();