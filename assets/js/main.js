/* AT Business Hotel — interactions */
(function () {
  'use strict';

  var header = document.getElementById('siteHeader');
  var navRow = document.getElementById('navRow');
  var toggle = document.querySelector('.nav-toggle');
  var closeBtn = document.querySelector('.menu-close');

  /* solid header after leaving the hero top */
  var mobileBook = document.querySelector('.mobile-book');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-solid', y > 80);
    if (mobileBook) mobileBook.classList.toggle('show', y > window.innerHeight * 0.85);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* mobile menu */
  function openMenu() {
    if (!navRow) return;
    navRow.classList.add('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    if (!navRow) return;
    navRow.classList.remove('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  if (toggle) toggle.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (navRow) {
    navRow.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* reveal on scroll */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* promo video: desktop / mobile source, play on demand */
  var promo = document.querySelector('.promo');
  var promoVideo = document.getElementById('promoVideo');
  if (promo && promoVideo) {
    var wantsMobile = function () {
      return window.matchMedia('(max-width: 820px)').matches;
    };
    var pickSource = function () {
      var next = promoVideo.getAttribute(wantsMobile() ? 'data-src-mobile' : 'data-src-pc');
      if (next && promoVideo.getAttribute('src') !== next) promoVideo.setAttribute('src', next);
    };
    pickSource();

    var playBtn = promo.querySelector('.promo-play');
    if (playBtn) {
      playBtn.addEventListener('click', function () {
        promoVideo.muted = false;
        promoVideo.setAttribute('controls', '');
        promo.classList.add('is-playing');
        var playing = promoVideo.play();
        if (playing && playing.catch) {
          playing.catch(function () {
            promoVideo.muted = true;
            promoVideo.play();
          });
        }
      });
    }
  }

  /* current year */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
