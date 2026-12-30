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
  if (safe(c.windows?.url)) {
    enable('windows', 'Download for Windows');
    const facts = [c.windows.version && `Version ${c.windows.version}`, c.windows.size].filter(Boolean).join(', ');
    if (facts) document.querySelector('[data-facts]').textContent = facts;
  }
  if (safe(c.web?.url)) enable('web', 'Play in browser');

  // Show the visitor's own device first.
  if (phone) document.querySelector('.get').classList.add('phone-first');
})();
