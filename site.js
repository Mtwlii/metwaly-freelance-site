/* Interactions only. All content is already in the HTML. */
(function () {
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var burger = document.getElementById('burger');
  var links = document.getElementById('navlinks');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
    });
  }

  var prog = document.getElementById('prog');
  var pfill = document.getElementById('pfill');
  var process = document.getElementById('process');
  addEventListener('scroll', function () {
    var h = document.documentElement;
    if (prog) prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    if (pfill && process) {
      var r = process.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * 0.4)));
      pfill.style.width = (p * 100) + '%';
    }
  }, { passive: true });

  var rv = document.querySelectorAll('.rv');
  if (reduced || !('IntersectionObserver' in window)) {
    rv.forEach(function (e) { e.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (e) { io.observe(e); });
  }

  if (!reduced) {
    var stage = document.getElementById('stage');
    addEventListener('mousemove', function (e) {
      if (!stage) return;
      var dx = e.clientX / innerWidth - 0.5, dy = e.clientY / innerHeight - 0.5;
      stage.querySelectorAll('.st').forEach(function (s, i) {
        var f = (i + 1) * 7;
        s.style.translate = (dx * f) + 'px ' + (dy * f) + 'px';
      });
      var av = stage.querySelector('.av');
      if (av) av.style.translate = (dx * -8) + 'px ' + (dy * -6) + 'px';
    }, { passive: true });
  }
})();
