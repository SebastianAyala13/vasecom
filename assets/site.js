(function () {
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cabecera y botón flotante
  var top = d.querySelector('.top'), fab = d.querySelector('.float-wa'), ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY || root.scrollTop;
    if (top) top.classList.toggle('scrolled', y > 12);
    if (fab) fab.classList.toggle('show', y > 520);
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Aparición al hacer scroll
  if (!reduce && 'IntersectionObserver' in window) {
    var sel = '.sec-head, .steps li, .topic, .real-intro, .real-cols > div, .finds-intro, .finds-list li, .tool, .tools-note, .portrait, .lead-copy, .faq h2, .faq details, .guide-card, .close h2, .close .btn';
    var els = [].slice.call(d.querySelectorAll(sel)), vh = window.innerHeight;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) {
      if (el.getBoundingClientRect().top < vh * 0.92) return;
      var sibs = el.parentNode ? [].slice.call(el.parentNode.children) : [];
      el.style.setProperty('--d', Math.min(sibs.indexOf(el), 5) * 70 + 'ms');
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  // Conteo del +200
  var num = d.querySelector('[data-count]');
  if (num && !reduce && 'IntersectionObserver' in window) {
    var target = +num.getAttribute('data-count'), done = false;
    new IntersectionObserver(function (es, o) {
      if (!es[0].isIntersecting || done) return;
      done = true; o.disconnect();
      var t0 = performance.now(), dur = 1300;
      (function step(t) {
        var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        num.textContent = '+' + Math.round(target * e);
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }, { threshold: 0.6 }).observe(num);
  }

  // Copiar código
  var btn = d.getElementById('copiar-codigo'), code = d.getElementById('codigo');
  if (btn && code) btn.addEventListener('click', function () {
    var ok = function () { btn.textContent = 'Copiado'; setTimeout(function () { btn.textContent = 'Copiar'; }, 1800); };
    var fb = function () { var r = d.createRange(); r.selectNodeContents(code); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Seleccionado'; };
    try { navigator.clipboard.writeText(code.textContent).then(ok, fb); } catch (e) { fb(); }
  });
})();
