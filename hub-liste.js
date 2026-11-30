/* Hukuki içerikler sayfası: her konu bölümünde ilk makaleler görünür, kalanı düğmeyle açılır;
   üstteki konu düğmelerinde o an bakılan bölüm işaretlenir. JavaScript yoksa tüm makaleler görünür. */
(function () {
  'use strict';
  var LIMIT = 6;
  var sections = document.querySelectorAll('.topic-section');
  if (!sections.length) return;

  Array.prototype.forEach.call(sections, function (sec) {
    var grid = sec.querySelector('.content-grid');
    if (!grid) return;
    var cards = grid.querySelectorAll('.content-card');
    if (cards.length <= LIMIT + 2) return;
    for (var i = LIMIT; i < cards.length; i++) cards[i].classList.add('is-extra');
    sec.classList.add('is-collapsed');
    var closedText = 'Tüm ' + cards.length + ' makaleyi göster';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'topic-more';
    btn.textContent = closedText;
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      var open = sec.classList.contains('is-collapsed');
      sec.classList.toggle('is-collapsed', !open);
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Daha az göster' : closedText;
      if (open) cards[LIMIT].focus();
      else sec.scrollIntoView({ block: 'start' });
    });
    grid.parentNode.insertBefore(btn, grid.nextSibling);
  });

  var nav = document.querySelector('.topic-chips');
  if (!nav || !('IntersectionObserver' in window)) return;
  var chips = {};
  Array.prototype.forEach.call(nav.querySelectorAll('a[href^="#"]'), function (a) { chips[a.getAttribute('href').slice(1)] = a; });
  var current = null;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var a = chips[e.target.id];
      if (!a || a === current) return;
      if (current) { current.classList.remove('is-active'); current.removeAttribute('aria-current'); }
      a.classList.add('is-active');
      a.setAttribute('aria-current', 'true');
      current = a;
      if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Array.prototype.forEach.call(sections, function (s) { io.observe(s); });
})();
