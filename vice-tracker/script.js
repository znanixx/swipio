(function () {
  'use strict';

  const SCROLL_NAV_THRESHOLD = 10;
  const FOOTER_START_YEAR = 2026;

  /**
   * App store URLs. GTA 6 Vice Tracker is not published yet — leave these empty
   * and the badges fall back to the download section with a "coming soon" hint.
   * Once the listings are live, paste the URLs here; every badge updates.
   */
  const STORE_URLS = {
    appStore: '',
    googlePlay: '',
  };

  function initStoreLinks() {
    document.querySelectorAll('a.store-btn').forEach((a) => {
      const img = a.querySelector('img');
      if (!img || !img.src) return;
      const key = img.src.includes('app-store')
        ? 'appStore'
        : img.src.includes('google-play')
          ? 'googlePlay'
          : null;
      if (!key) return;

      const url = STORE_URLS[key];
      if (url) {
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        return;
      }

      a.href = '#download';
      a.title = 'Coming soon to the App Store and Google Play';
      a.setAttribute('aria-disabled', 'true');
    });
  }

  function initNavScroll() {
    const nav = document.getElementById('nav');
    if (!nav) return;
    window.addEventListener(
      'scroll',
      () => nav.classList.toggle('scrolled', window.scrollY > SCROLL_NAV_THRESHOLD),
      { passive: true }
    );
  }

  function initFooterYear() {
    const el = document.getElementById('footer-year');
    if (!el) return;
    const year = new Date().getFullYear();
    const range = year === FOOTER_START_YEAR
      ? String(FOOTER_START_YEAR)
      : `${FOOTER_START_YEAR}\u2013${year}`;
    el.textContent = `\u00A9 Znanixx ${range}`;
  }

  function initScrollReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.fade-in').forEach((el) => {
      if (el.closest('#hero')) {
        el.classList.add('visible');
        return;
      }
      observer.observe(el);
    });
  }

  initStoreLinks();
  initNavScroll();
  initFooterYear();
  initScrollReveal();
})();
