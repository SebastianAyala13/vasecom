(function () {
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  // Cabecera y botón flotante
  var top = d.querySelector('.top'), fab = d.querySelector('.float-wa'), path = d.querySelector('.path'), ticking = false;
  var steps = path ? [].slice.call(path.children) : [];
  if (path && !reduce) path.classList.add('live');
  function onScroll() {
    ticking = false;
    var y = window.scrollY || root.scrollTop;
    if (top) top.classList.toggle('scrolled', y > 12);
    if (fab) fab.classList.toggle('show', y > 520);
    if (path && !reduce) {
      var r = path.getBoundingClientRect(), mid = window.innerHeight * 0.62;
      var p = Math.max(0, Math.min(1, (mid - r.top) / Math.max(r.height, 1)));
      path.style.setProperty('--p', p.toFixed(3));
      steps.forEach(function (li) { li.classList.toggle('on', li.getBoundingClientRect().top < mid); });
    }
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // Aparición al hacer scroll
  if (!reduce && hasIO) {
    var sel = '.sec-head, .steps li, .topic, .real-intro, .real-cols > div, .tool, .tools-note, .portrait, .lead-copy, .faq h2, .faq details, .guide-card, .close h2, .close .btn, .stat, .chart, .ia-row, .money-copy, .ticket, .src, .ms-photo, .ms-copy, .ms-stat, .ms-why';
    var els = [].slice.call(d.querySelectorAll(sel)), vh = window.innerHeight;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    els.forEach(function (el) {
      if (el.getBoundingClientRect().top < vh * 0.92) return;
      var sibs = el.parentNode ? [].slice.call(el.parentNode.children) : [];
      el.style.setProperty('--d', Math.min(sibs.indexOf(el), 5) * 70 + 'ms');
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  // Conteo de cifras
  if (!reduce && hasIO) {
    var fmt = function (v, dec) { return v.toFixed(dec).replace('.', ','); };
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        co.unobserve(en.target);
        var el = en.target, target = parseFloat(el.getAttribute('data-count')), dec = +(el.getAttribute('data-dec') || 0);
        var pre = el.getAttribute('data-prefix'); if (pre === null) pre = el.hasAttribute('data-plus') ? '+' : '';
        var t0 = performance.now(), dur = 1400;
        (function step(t) {
          var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
          el.textContent = pre + fmt(target * e, dec) + (el.getAttribute('data-suffix') || '');
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.6 });
    [].forEach.call(d.querySelectorAll('[data-count]'), function (el) { co.observe(el); });
  }

  // Copiar código
  var btn = d.getElementById('copiar-codigo'), code = d.getElementById('codigo');
  if (btn && code) btn.addEventListener('click', function () {
    var ok = function () { btn.textContent = 'Copiado'; setTimeout(function () { btn.textContent = 'Copiar'; }, 1800); };
    var fb = function () { var r = d.createRange(); r.selectNodeContents(code); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Seleccionado'; };
    try { navigator.clipboard.writeText(code.textContent).then(ok, fb); } catch (e) { fb(); }
  });
})();
