(() => {
  const WA = '971504077885';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const L = document.documentElement.lang === 'ar' ? 'ar' : 'en';

  // year
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  // mobile nav
  const burger = $('.burger'), mnav = $('.mobile-nav');
  if (burger && mnav) {
    const set = open => { mnav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; };
    burger.addEventListener('click', () => set(!mnav.classList.contains('open')));
    $$('a', mnav).forEach(a => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', e => e.key === 'Escape' && set(false));
  }

  // hide header on scroll down
  let lastY = 0; const header = $('.header');
  addEventListener('scroll', () => {
    const y = scrollY;
    if (header) header.style.transform = (y > lastY && y > 300) ? 'translateY(-130%)' : '';
    lastY = y;
  }, { passive: true });

  // reveal
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach(el => io.observe(el));

  // count-up
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count, t0 = performance.now();
    const step = t => { const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); co.unobserve(el);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => co.observe(el));

  // method stages (auto-cycling tabs)
  const tabs = $$('.stages [role=tab]'), panels = $$('.stage-panel'), bar = $('.progress i'), cur = $('[data-stage-cur]');
  let idx = 0, timer;
  const show = i => {
    idx = i;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
    panels.forEach((p, k) => p.classList.toggle('is-on', k === i));
    if (bar) bar.style.width = ((i + 1) / tabs.length * 100) + '%';
    if (cur) cur.textContent = String(i + 1).padStart(2, '0');
  };
  const auto = () => { clearInterval(timer); timer = setInterval(() => show((idx + 1) % tabs.length), 5200); };
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => { show(k); auto(); });
    t.addEventListener('keydown', e => {
      const n = tabs.length; let j = null;
      if (e.key === 'ArrowDown') j = (k + 1) % n; if (e.key === 'ArrowUp') j = (k - 1 + n) % n;
      if (j !== null) { e.preventDefault(); show(j); tabs[j].focus(); auto(); }
    });
  });
  const method = $('#method');
  if (method && tabs.length) {
    show(0);
    new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? auto() : clearInterval(timer)), { threshold: .2 }).observe(method);
  }

  // WhatsApp links with prefilled message: <a data-wa="text">
  $$('[data-wa]').forEach(a => {
    a.href = `https://wa.me/${WA}?text=${encodeURIComponent(a.dataset.wa)}`;
    a.target = '_blank'; a.rel = 'noopener';
  });

  // contact form -> WhatsApp
  const form = $('#wa-form');
  if (form) {
    const pv = $('#wa-preview');
    const T = L === 'ar'
      ? { hi: 'مرحباً ولاء،', name: 'الاسم', need: 'أحتاج', biz: 'نوع النشاط', city: 'المدينة', lang: 'اللغة', msg: 'التفاصيل' }
      : { hi: 'Hi Walaa,', name: 'Name', need: 'I need', biz: 'Business', city: 'City', lang: 'Language', msg: 'Details' };
    const build = () => {
      const f = new FormData(form), lines = [T.hi];
      for (const k of ['name', 'need', 'biz', 'city', 'lang', 'msg']) { const v = (f.get(k) || '').toString().trim(); if (v) lines.push(`${T[k]}: ${v}`); }
      return lines.join('\n');
    };
    const upd = () => pv.lastChild.textContent = build();
    form.addEventListener('input', upd); upd();
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(build())}`, '_blank', 'noopener');
    });
  }
})();
